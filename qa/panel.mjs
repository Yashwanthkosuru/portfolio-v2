import { chromium, firefox, webkit } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { existsSync } from "node:fs";
const origin = "https://www.yashwanth-a-kosuru.com";
const shots = process.env.AFTER_SHOTS;
for (const engine of [chromium, firefox, webkit]) {
  const b = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME } : {},
  );
  try {
    for (const [width, height] of [
      [390, 844],
      [1440, 900],
      [320, 650],
    ]) {
      const c = await b.newContext({
        viewport: { width, height },
        colorScheme: "dark",
      });
      const p = await c.newPage(),
        errors = [];
      p.setDefaultTimeout(5500);
      p.on("pageerror", (e) => errors.push(e.message));
      await p.route("**/*", async (r) => {
        const u = new URL(r.request().url());
        if (u.origin !== origin || r.request().method() !== "GET")
          return r.abort();
        if (u.pathname === "/")
          return r.fulfill({
            contentType: "text/html",
            body: (await import("node:fs"))
              .readFileSync("dist/index.html", "utf8")
              .replace(
                "</head>",
                '<meta name="contact-settings" content="' +
                  origin +
                  '" data-key="demo" data-template="demo" data-service="demo"></head>',
              ),
          });
        const path = resolve("dist", u.pathname.slice(1));
        return existsSync(path) ? r.fulfill({ path }) : r.abort();
      });
      await p.goto(origin);
      const q = (s) => p.locator(s).first(),
        press = (s) => q(s).press("Enter");
      for (const theme of ["night", "day"]) {
        const snap = async (name) => {
          if (shots && engine === chromium && width > 320)
            await p.screenshot({
              path: shots + "/" + theme + width + name + ".jpg",
              quality: 88,
            });
        };
        if (theme === "day") await press(".theme");
        await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await p.waitForTimeout(800);
        await press(".friend");
        await q("#mini input").fill("Are you open to freelance work?");
        await press("#mini input");
        await q("#mini .conversation a").waitFor();
        assert.equal(
          await q("#mini input").evaluate((e) => getComputedStyle(e).fontSize),
          "16px",
        );
        assert.equal(
          await q("#mini .ask").evaluate((e) => getComputedStyle(e).fontSize),
          "14px",
        );
        await snap("chat");
        if (theme === "night" && engine === chromium && width !== 320) {
          const issues = (
            await new AxeBuilder({ page: p }).include("#mini").analyze()
          ).violations;
          console.log(
            "chat axe",
            width,
            issues.map((v) => v.id),
          );
          assert.equal(issues.length, 0);
        }
        await press(".minus");
        await q("#mini").waitFor({ state: "hidden" });
        await press(".friend");
        assert.equal(await p.locator("#mini .ask").count(), 1);
        for (let i = 0; i < 3; i++) await press(".ideas button");
        assert.ok(
          await q(".conversation").evaluate(
            (el) => el.scrollHeight > el.clientHeight,
          ),
        );
        await press(".reset-chat");
        assert.equal(await p.locator("#mini .ask").count(), 0);
        await p.keyboard.press("Escape");
        await q("#mini").waitFor({ state: "hidden" });
        await q(".collab").evaluate((e) =>
          e.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await p.waitForTimeout(700);
        await snap("project");
        await press(".collab a");
        await p.waitForTimeout(750);
        assert.ok(await q(".letter").evaluate((e) => e.open));
        assert.ok(
          await q("[name=from_email]").evaluate(
            (e) => e === document.activeElement,
          ),
        );
        assert.equal(await q("[name=subject]").inputValue(), "Project enquiry");
        await q("[name=subject]").fill("Keep my subject");
        await press(".collab a");
        assert.equal(await q("[name=subject]").inputValue(), "Keep my subject");
        await q("[name=subject]").fill("");
        await press(".letter summary");
        await p.evaluate(() =>
          scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
        );
        await p.waitForTimeout(1300);
        await snap("footer");
        const sig = await q(".signature").boundingBox(),
          avatar = await q(".friend").boundingBox();
        console.log(
          engine.name(),
          width,
          theme,
          "gap",
          Math.round(sig.y - avatar.y - avatar.height),
        );
        assert.ok(
          sig.y >= avatar.y + avatar.height ||
            avatar.x >= sig.x + sig.width ||
            sig.x >= avatar.x + avatar.width,
        );
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
      }
      assert.deepEqual(errors, []);
      await c.close();
    }
  } finally {
    await b.close();
  }
}
