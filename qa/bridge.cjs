const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(9000);
    const requests = [];
    await p.route("**/*", (r) => {
      const u = new URL(r.request().url());
      if (u.origin !== "https://preview.invalid") return r.abort();
      if (u.pathname === "/api/mini") {
        requests.push(r.request().postDataJSON());
        return requests.length === 1
          ? r.fulfill({ status: 503, json: {} })
          : r.fulfill({
              json: {
                mode: "generated",
                text: "Mock response for approved evidence.",
              },
            });
      }
      if (u.pathname === "/")
        return r.fulfill({
          contentType: "text/html",
          body: fs
            .readFileSync("public/index.html", "utf8")
            .replace(
              "</head>",
              '<meta name="mini-enabled" content="yes"></head>',
            ),
        });
      return r.fulfill({ path: "public" + u.pathname });
    });
    await p.goto("https://preview.invalid/");
    await p.click(".friend");
    await p.fill("#question", "What is YBuy? canary");
    await p.press("#question", "Enter");
    await p.getByText("Retry AI").click();
    await p.getByText("Mock response", { exact: false }).waitFor();
    assert.equal(requests.length, 2);
    for (const req of requests) {
      assert.deepEqual(req, { question: "What is YBuy? canary", previous: "" });
    }
    await p.fill("#question", "How does it work?");
    await p.press("#question", "Enter");
    await p.waitForFunction(
      () => document.querySelectorAll(".conversation a").length >= 3,
    );
    assert.deepEqual(requests[2], {
      question: "How does it work?",
      previous: "What is YBuy? canary",
    });
    await p.keyboard.press("Escape");
    await p.evaluate(() => {
      Object.assign(window.portfolioInterests, {
        listening: "Test track",
        watching: "TEST TV",
        playing: "TEST GAME",
        playlist: "https://playlist.invalid/",
      });
    });
    const toys = p.locator(".toys button");
    for (const [i, v] of ["TEST TV", "Test track", "TEST GAME"].entries()) {
      await toys.nth(i).click();
      assert((await p.textContent(".taste")).includes(v));
      await p.keyboard.press("Escape");
    }
    console.log(
      "Mock HTTPS fallback, retry, generated reply, question and single follow-up context and three configured interest controls passed.",
    );
  } finally {
    await b.close();
  }
})();
