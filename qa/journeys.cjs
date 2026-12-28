const { chromium, firefox, webkit } = require("playwright"),
  assert = require("node:assert/strict"),
  path = require("node:path"),
  { pathToFileURL } = require("node:url");
const root = pathToFileURL(
  path.resolve(process.env.PREVIEW || "public") + "/",
).href;
(async () => {
  for (const engine of [chromium, firefox, webkit]) {
    const b = await engine.launch(
      engine === chromium ? { executablePath: process.env.CHROME } : {},
    );
    try {
      for (const width of [390, 1366]) {
        const p = await b.newPage({
          viewport: { width, height: 850 },
          colorScheme: width === 390 ? "light" : "dark",
        });
        const errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        await p.route(/^https?:/, (r) => {
          errors.push("unexpected live request");
          return r.abort();
        });
        await p.clock.install();
        const q = (s) => p.locator(s).first(),
          run = (ms) => p.clock.runFor(ms),
          focus = async (s) => {
            await q(s).evaluate((e) =>
              e.scrollIntoView({ block: "center", behavior: "instant" }),
            );
            await p.waitForTimeout(850);
          };
        const stop = () => q(".canal").getAttribute("data-stop");
        const pose = () => q(".waypoints").getAttribute("style");
        await p.goto(root + "index.html");
        assert.equal(await p.locator(".pipeline").count(), 0);
        await run(2200);
        assert.equal(await q(".discovery").getAttribute("data-step"), "0");
        await focus(".canal");
        await run(4300);
        assert.equal(await stop(), "0");
        await q(".canal .hold24").click();
        let frozen = await pose();
        await run(5000);
        assert.equal(await pose(), frozen);
        await q(".canal .hold24").click();
        await run(2600);
        assert.equal(await stop(), "1");
        await run(7200);
        assert.equal(await stop(), "2");
        assert.match(await q(".pass").innerText(), /iGA/);
        await q(".canal .replay24").click();
        await run(1200);
        assert.equal(await stop(), "0");
        await p.locator(".waypoints button").nth(1).press("Enter");
        await run(16000);
        assert.equal(await stop(), "1");
        assert(await q(".canal .hold24").isDisabled());
        await focus(".discovery");
        await q(".discovery .replay24").click();
        await run(3500);
        await q(".discovery .hold24").click();
        const step = await q(".discovery").getAttribute("data-step");
        await run(4600);
        assert.equal(step, await q(".discovery").getAttribute("data-step"));
        await q(".discovery .hold24").click();
        await run(33500);
        assert.equal(await q(".discovery").getAttribute("data-view"), "winner");
        assert.equal(
          await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
        );
        await q('.copyblock a[href="ybuy.html"]').click();
        await p.waitForURL("**/ybuy.html");
        assert.equal(await p.locator(".pipeline").count(), 2);
        for (const id of ["Category intelligence", "Recommendation pipeline"]) {
          const sel = '.pipeline[aria-label="' + id + '"]';
          await focus(sel + " .station:first-child");
          await run(3500);
          await q(sel + " .hold24").click();
          const active = await q(sel + " .live small").textContent();
          await run(6000);
          assert.equal(await q(sel + " .live small").textContent(), active);
          await q(sel + " .replay24").click();
          await p.waitForTimeout(600);
          await run(350);
          assert(await q(sel + " .station:first-child.live").count());
          await focus(sel + " .station:last-child");
          await run(15000);
          assert(await q(sel + " .station:last-child.live").count());
        }
        await p.emulateMedia({ reducedMotion: "reduce" });
        await p.reload();
        assert(await q(".static24").isVisible());
        assert(await q(".pipeline .hold24").isHidden());
        await p.goto(root + "index.html");
        await focus(".canal");
        await run(16000);
        assert.equal(await stop(), "0");
        await p.locator(".waypoints button").last().click();
        assert.equal(await stop(), "2");
        assert.equal(
          await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
        );
        assert.deepEqual(errors, []);
        console.log(
          engine.name(),
          width,
          "career start, pause, arrivals, replay, keyboard override, discovery, case path, reduced motion passed",
        );
        await p.close();
      }
    } finally {
      await b.close();
    }
  }
})();
