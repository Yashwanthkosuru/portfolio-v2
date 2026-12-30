// Stage the approved static files without uploading source, tests or history.
import {
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
  existsSync,
  unlinkSync,
  readdirSync,
  lstatSync,
} from "node:fs";
import { createHash } from "node:crypto";
const production = process.env.VERCEL_ENV === "production";
const approvedOrigin = "https://www.yashwanth-a-kosuru.com";
// Only public production defaults to indexing. Explicit blank keeps private builds closed.
const raw = production
  ? (process.env.SITE_ORIGIN ?? approvedOrigin).trim()
  : "";
const origin = raw ? new URL(raw).origin : "";
if (
  raw &&
  (!/^https:\/\/[a-z0-9.-]+\.[a-z]+\/?$/i.test(raw) ||
    new URL(origin).hostname === "ybuy.yashwanth-a-kosuru.com")
)
  throw Error("Use an approved HTTPS origin without path or credentials");
const pages = [
  "index",
  "listing",
  "orders",
  "migration",
  "federation",
  "ybuy",
  "404",
];
const files =
  "mark.svg journey.webp refinement.css window.js district.js interests.js topics.js mini.js world.css morning-1.webp morning-2.webp morning-0.webp share.jpg Yashwanth_AK_Resume.pdf Learning.webp Rising.webp Tower.webp glory.webp insta.webp trophy.webp guide.svg walk.svg room-0.webp room-1.webp room-2.webp tour.js final.css map.svg portrait.webp site.css night.css polish.css refine.css theme.js studio.js manrope-LICENSE mono-LICENSE space-LICENSE manrope.woff2 mono.woff2 space.woff2".split(
    " ",
  );
const expected =
  "b2ddc842bfb5c9b16c205d7b320c31fe61efeee3b9f68a48e124f2871dd090cc";
for (const dir of ["assets", "dist"]) {
  if (
    createHash("sha256")
      .update(readFileSync(`${dir}/Yashwanth_AK_Resume.pdf`))
      .digest("hex") !== expected
  )
    throw Error("R3 checksum mismatch");
}
// The test site can accept messages without opting into indexing.
const mailOrigin = process.env.EMAILJS_ORIGIN?.trim() || approvedOrigin;
const active =
  process.env.VERCEL_ENV === "production" &&
  process.env.EMAILJS_ENABLED === "true";
const {
  EMAILJS_SERVICE_ID: service,
  EMAILJS_TEMPLATE_ID: template,
  EMAILJS_PUBLIC_KEY: key,
} = process.env;
if (
  active &&
  process.env.EMAILJS_CONTROLS_APPROVED === "true" &&
  (!/^https:\/\/[a-z0-9.-]+\.[a-z]+$/i.test(mailOrigin) ||
    new URL(mailOrigin).origin !== mailOrigin ||
    (origin && mailOrigin !== origin) ||
    ![service, template, key].every((v) => v && /^[a-zA-Z0-9_-]+$/.test(v)))
)
  throw Error("EmailJS requires an approved origin and public settings");
mkdirSync("public", { recursive: true });
// Retire only the unmodified V2.3 generated sunset. Preserve unknown user files.
const prior = "public/room-3.webp";
if (
  existsSync(prior) &&
  lstatSync(prior).isFile() &&
  createHash("sha256").update(readFileSync(prior)).digest("hex") ===
    "b8068bd665d80e6a2a1ecee5a92d7d5da5f725ec524d2a038cf0d3afa1f2f47d"
)
  unlinkSync(prior);
if (
  existsSync("public/ybuy-mobile.jpg") &&
  lstatSync("public/ybuy-mobile.jpg").isFile() &&
  createHash("sha256")
    .update(readFileSync("public/ybuy-mobile.jpg"))
    .digest("hex") ===
    "790487b7bdf97b4f8e38d2859e837df023db15bb53e1371afb4b572164c934b2"
)
  unlinkSync("public/ybuy-mobile.jpg");
if (
  existsSync("public/ybuy-landing.jpg") &&
  lstatSync("public/ybuy-landing.jpg").isFile() &&
  createHash("sha256")
    .update(readFileSync("public/ybuy-landing.jpg"))
    .digest("hex") ===
    "070b4f9e962f64041bafc23fcf8fcd7976fb90320b4b98d2e953c32bdd86c493"
)
  unlinkSync("public/ybuy-landing.jpg");
const permitted = new Set([
  ...files,
  ...pages.map((p) => `${p}.html`),
  "robots.txt",
  "sitemap.xml",
]);
for (const f of readdirSync("public"))
  if (!permitted.has(f) || !lstatSync(`public/${f}`).isFile())
    throw Error("Unexpected output file. Use a fresh build directory.");
for (const f of files) copyFileSync(`dist/${f}`, `public/${f}`);
const urls = [];
for (const page of pages) {
  const file = `${page}.html`;
  let html = readFileSync(`dist/${file}`, "utf8");
  if (
    process.env.MINI_ENABLED === "true" &&
    process.env.MINI_CONTROLS_APPROVED === "true" &&
    process.env.MINI_ORIGIN &&
    process.env.MINI_PROVIDER_KEY &&
    process.env.VERCEL_ENV === "production"
  ) {
    html = html.replace(
      "</head>",
      '<meta name="mini-enabled" content="yes"></head>',
    );
  }
  if (process.env.VERCEL_ENV === "production")
    html = html.replace(
      "</head>",
      '<meta name="contact-draft" content="yes"></head>',
    );
  if (active && process.env.EMAILJS_CONTROLS_APPROVED === "true")
    html = html.replace(
      "</head>",
      `<meta name="contact-settings" content="${mailOrigin}" data-service="${service}" data-template="${template}" data-key="${key}"></head>`,
    );
  if (page === "404")
    html = html.replaceAll(/(href|src)="(?!#|https:|mailto:)/g, '$1="/');
  else if (origin) {
    const url = `${origin}/${page === "index" ? "" : file}`;
    urls.push(url);
    html = html.replace(
      '<meta name="robots" content="noindex, nofollow">',
      `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/share.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Yashwanth A Kosuru, backend and full stack engineer, at a pixel-art desk after dark"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${origin}/share.jpg">`,
    );
  }
  writeFileSync(`public/${file}`, html);
}
if (origin)
  writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
  );
else if (existsSync("public/sitemap.xml")) unlinkSync("public/sitemap.xml");
writeFileSync(
  "public/robots.txt",
  origin
    ? `User-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
