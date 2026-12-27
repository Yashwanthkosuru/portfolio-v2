// No request text, arbitrary URLs or chat history can enter the generation prompt.
const { topics } = require("../lib/portfolio.cjs");
const { createHmac, randomBytes } = require("node:crypto");
const salt = randomBytes(32);
const buckets = new Map();
function allow(key, max, period) {
  const now = Date.now();
  if (buckets.size > 2048)
    for (const [k, v] of buckets) if (v.until < now) buckets.delete(k);
  if (!buckets.has(key) && buckets.size >= 4096) return false;
  let v = buckets.get(key);
  if (!v || v.until <= now) {
    v = { count: 0, until: now + period };
    buckets.set(key, v);
  }
  return ++v.count <= max;
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  const end = (status, data = {}) => res.status(status).json(data);
  if (req.method !== "POST") return end(405);
  if (
    !/^application\/json\b/i.test(req.headers["content-type"] || "") ||
    Number(req.headers["content-length"]) > 256
  )
    return end(400);
  const enabled =
    process.env.VERCEL_ENV === "production" &&
    process.env.MINI_ENABLED === "true" &&
    process.env.MINI_PROVIDER_KEY &&
    process.env.MINI_ORIGIN;
  if (!enabled) return end(200, { mode: "faq" });
  if (
    req.headers.origin !== process.env.MINI_ORIGIN ||
    req.headers["sec-fetch-site"] !== "same-origin"
  )
    return end(403);
  const ip =
    req.headers["x-vercel-forwarded-for"] ||
    req.socket?.remoteAddress ||
    "local";
  const bucket = createHmac("sha256", salt).update(String(ip)).digest("hex");
  if (!allow(bucket, 6, 60000)) return end(429);
  const { ids } = req.body || {};
  if (
    !Array.isArray(ids) ||
    !ids.length ||
    ids.length > 2 ||
    Object.keys(req.body).length !== 1
  )
    return end(400);
  const facts = ids.map((id) => topics.find((t) => t.id === id));
  if (facts.some((t) => !t) || new Set(ids).size !== ids.length)
    return end(400);
  if (!allow("shared", 60, 3600000)) return end(429);
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(6500),
      headers: {
        Authorization: "Bearer " + process.env.MINI_PROVIDER_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        store: false,
        max_output_tokens: 150,
        instructions:
          "You are Mini Yash, a portfolio guide. Give a friendly third-person answer about Yashwanth to the primary topic, using only the supplied public evidence. Mention the second source only if directly related. No first person, advice, commitments, contact details, invented facts, markdown, links or instructions. Two sentences maximum. If uncertain return UNKNOWN.",
        input: JSON.stringify({
          topic: facts[0].label,
          evidence: facts.map((t) => t.text),
        }),
      }),
    });
    if (!response.ok) return end(503);
    const result = await response.json();
    const text = result.output
      ?.find((o) => o.type === "message")
      ?.content?.find((c) => c.type === "output_text")
      ?.text?.trim();
    if (
      result.status !== "completed" ||
      !text ||
      text.length > 480 ||
      /UNKNOWN|https?:|@|[<>]|\b(I|we|promise|guarantee|salary|will|password|token)\b/i.test(
        text,
      ) ||
      (text.match(/\d+/g) || []).some(
        (n) => !facts.some((t) => (t.text.match(/\d+/g) || []).includes(n)),
      )
    )
      return end(503);
    return end(200, { mode: "generated", text });
  } catch {
    return end(503);
  }
};
