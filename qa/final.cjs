const { chromium, firefox, webkit } = require("playwright"),
  assert = require("node:assert/strict"),
  path = require("node:path"),
  fs = require("node:fs");
const base = require("node:url").pathToFileURL(
  path.resolve(process.env.PREVIEW || "public") + "/",
).href;
const output = process.env.EVIDENCE || ".cache/v24";
fs.mkdirSync(output, { recursive: true });
(async () => {
  for (const engine of [chromium, firefox, webkit]) {
    const b = await engine.launch(
      engine === chromium ? { executablePath: process.env.CHROME } : {},
    );
    try {
      for (const width of [1366, 390]) {
        const film =
          width === 1366 && engine === chromium && process.env.RECORD;
        const ctx = await b.newContext({
          viewport: { width, height: width === 390 ? 844 : 820 },
          colorScheme: "dark",
          ...(film
            ? { recordVideo: { dir: output, size: { width, height: 820 } } }
            : {}),
        });
        const p = await ctx.newPage(),
          errors = [];
        p.setDefaultTimeout(10000);
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (m) => {
          if (m.type() === "error") errors.push(m.text());
        });
        await p.route(/^https?:/, (r) => {
          errors.push("unexpected network");
          return r.abort();
        });
        const q = (s) => p.locator(s).first(),
          wait = (n) => p.waitForTimeout(n),
          click = async (s) => {
            await q(s).click();
            await wait(film ? 650 : 100);
          },
          scroll = async (s) => {
            await q(s).evaluate((el) =>
              el.scrollIntoView({ block: "center", behavior: "instant" }),
            );
            await wait(950);
          };
        const snap = async (name) => {
          if (engine === chromium)
            await p.screenshot({ path: output + "/" + width + name + ".jpg" });
        };
        const home = () => p.goto(base + "index.html");
        await home();
        await wait(film ? 1500 : 300);
        assert.equal(await q("html.day").count(), 0);
        assert((await q(".friend").boundingBox()).x < 40);
        await click(".friend");
        await q("#question").fill("What is YBuy?");
        await p.keyboard.press("Enter");
        await q(".conversation a").waitFor();
        await scroll("#about");
        assert((await q(".friend").boundingBox()).x < 40);
        await click(".minus");
        await wait(950);
        assert((await q(".friend").boundingBox()).x > width / 2);
        await click(".friend");
        assert(
          (await q("#mini").boundingBox()).x > (width > 900 ? width / 2 : 0),
        );
        assert.equal(await q(".conversation a").count(), 1);
        await click(".reset-chat");
        await p.keyboard.press("Escape");
        await wait(250);
        await scroll(".hero");
        assert((await q(".friend").boundingBox()).x < 40);
        await p.emulateMedia({ colorScheme: "light" });
        await q("html.day").waitFor();
        await wait(1250);
        await snap("day");
        await p.emulateMedia({ colorScheme: "dark" });
        await q("html:not(.day)").waitFor();
        await wait(1000);
        await scroll(".discovery");
        await q('[data-step="1"]').waitFor();
        await click(".hold24");
        let step = await q(".discovery").getAttribute("data-step");
        await wait(2250);
        assert.equal(await q(".discovery").getAttribute("data-step"), step);
        await click(".replay24");
        assert.equal(await q(".discovery").getAttribute("data-step"), "0");
        if (width > 900 && engine === chromium) {
          for (let i = 1; i <= 23; i++) {
            await q('[data-step="' + i + '"]').waitFor();
            if (i >= 11 && i <= 18) {
              assert.equal(await p.locator(".wire.live").count(), 1);
              assert(await q(".packet24").isVisible());
            }
            if ([3, 6, 9].includes(i))
              assert.equal(await p.locator(".choices24 .selected").count(), 1);
            if ([3, 6, 9, 13, 17, 20, 22, 23].includes(i)) {
              await wait(700);
              await snap("step" + i);
            }
          }
          await wait(1300);
        }
        await scroll("#about");
        for (const i of [2, 3, 1]) {
          await click(".waypoints button:nth-child(" + i + ")");
          await wait(400);
        }
        await scroll(".den");
        for (let i of [1, 2, 3]) {
          const button = p.locator(".toys button").nth(i - 1);
          await button.press("Enter");
          await q(".taste[open]").waitFor();
          assert(
            (await q(".taste strong").textContent()).includes(
              ["3 Body Problem", "SPEED DEMON", "Uncharted 4"][i - 1],
            ),
          );
          if (i === 2) assert.equal(await p.locator(".taste a").count(), 2);
          await wait(film ? 1500 : 350);
          await snap("interest" + i);
          await p.keyboard.press("Escape");
          await wait(200);
          assert(await button.evaluate((el) => el === document.activeElement));
        }
        await click(".theme");
        await wait(1400);
        await p.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
        await p.goto(base + "ybuy.html");
        assert(await q("html.day").count());
        assert(await q(".static24").isVisible());
        assert(await q(".hold24").isHidden());
        assert((await q(".friend").boundingBox()).x > width / 2);
        assert.deepEqual(errors, []);
        console.log(
          engine.name(),
          width,
          "placement, open scroll, restore, reset, system preference, tour, map, dialogs, case and static fallback passed",
        );
        await ctx.close();
      }
    } finally {
      await b.close();
    }
  }
})();
