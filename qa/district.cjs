const { chromium, firefox, webkit } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const fs = require("node:fs");
(async () => {
  const engine = { chromium, firefox, webkit }[process.argv[2] || "chromium"];
  const browser = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME } : {},
  );
  const out = process.env.OUT || ".cache/map";
  fs.mkdirSync(out, { recursive: true });
  try {
    for (const width of [320, 390, 800, 1024, 1440, 1920]) {
      const p = await browser.newPage({
        viewport: { width, height: 890 },
        reducedMotion: "reduce",
        hasTouch: width < 900,
      });
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.setDefaultTimeout(6000);
      await p.goto(
        pathToFileURL(
          path.resolve(process.env.PREVIEW || "public", "index.html"),
        ).href,
      );
      for (const theme of ["night", "day"]) {
        if (theme === "day") await p.click(".theme");
        const select = async (b) => (width < 900 ? b.tap() : b.press("Enter"));
        for (const [node, target] of Object.entries({
          ui: "migration",
          api: "federation",
          db: "listing",
          ai: "ybuy",
          jobs: "orders",
        })) {
          const b = p.locator("[data-node=" + node + "]");
          await select(b);
          assert.equal(await b.getAttribute("aria-pressed"), "true");
          assert.equal(
            await p.locator(".layer:visible a").getAttribute("href"),
            target + ".html",
          );
          assert.equal(
            await p.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            ),
            0,
          );
          if (node === "ai" && [390, 1440].includes(width)) {
            await p
              .locator(".borough")
              .screenshot({ path: path.join(out, theme + width + "-ai.jpg") });
          }
        }
        for (const [i, count] of [5, 6, 7].entries()) {
          await select(p.locator(".traces button").nth(i));
          assert.equal(await p.locator(".traces li:visible").count(), count);
          assert.equal(await p.locator(".packet").isVisible(), false);
          assert.equal(
            await p.evaluate(
              () => document.documentElement.scrollWidth - innerWidth,
            ),
            0,
          );
          if (i === 2 && [390, 1440].includes(width))
            await p
              .locator(".borough")
              .screenshot({
                path: path.join(out, theme + width + "-request.jpg"),
              });
        }
        await select(p.locator("[data-node=api]"));
        assert.equal(await p.locator(".traces ol").isVisible(), false);
        assert.equal(await p.locator(".live-product").count(), 0);
      }
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        width,
        "both themes, all five destinations and three flows passed",
      );
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
