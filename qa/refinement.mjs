import { chromium, firefox, webkit } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const base =
  "http://127.0.0.1:" + (process.env.PORTFOLIO_DAY_PORT ?? "48174") + "/";
const issues = [];
const pages = [
  "index",
  "listing",
  "migration",
  "federation",
  "orders",
  "ybuy",
  "404",
];
for (const engine of [chromium, firefox, webkit]) {
  const b = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME } : {},
  );
  try {
    const c = await b.newContext({ reducedMotion: "reduce" });
    const p = await c.newPage();
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => issues.push(e.message));
    const q = (s) => p.locator(s).first();
    const say = async (s) => {
      await p.waitForFunction(
        (t) => document.querySelector(".bye span")?.textContent.includes(t),
        s,
      );
    };
    await p.goto(base);
    await say("stopping");
    assert.ok(await q(".note input").isDisabled());
    await q(".category select").selectOption("Cameras");
    await q(".bonus input").check();
    assert.equal(await q("[data-model]").textContent(), "Snap");
    await q(".category select").selectOption("Headphones");
    await p.locator(".lab button").nth(1).click();
    await q(".bonus input").check();
    assert.equal(await q("[data-model]").textContent(), "Core");
    await q(".category select").selectOption("Cameras");
    if (engine === chromium) {
      await q(".hello").screenshot({ path: "qa/welcome.png" });
      await q(".bye").screenshot({ path: "qa/farewell.png" });
    }
    assert.ok(await q(".note button").isDisabled());
    await q(".theme").press("Enter");
    await q('a[href="ybuy.html"]').click();
    await say("exploring");
    assert.ok(await q("html.day").count());
    await q(".turn a").click();
    await p.waitForURL("**/orders.html");
    await p.goBack();
    await p.waitForURL("**/ybuy.html");
    await q(".logo").click();
    await p.waitForFunction(() =>
      document.querySelector(".hello span")?.textContent.includes("back"),
    );
    await q("a[download]").click();
    await say("résumé");
    await q(".letter summary").press("Enter");
    await say("mind");
    await p.evaluate(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: { writeText: async () => {} },
      }),
    );
    await q(".copy").click();
    await say("hearing");
    console.log(
      engine.name(),
      "theme, back, return greeting, default, exploration, CV, form, copied",
    );
    await c.close();
    const ctx = await b.newContext({ reducedMotion: "reduce" });
    const t = await ctx.newPage();
    t.setDefaultTimeout(7500);
    await t.route("**/*", (route) => {
      if (!route.request().url().startsWith(base)) return route.abort();
      if (route.request().url() === base)
        return route.fulfill({
          contentType: "text/html",
          body: readFileSync("dist/index.html", "utf8").replace(
            "</head>",
            `<meta name="contact-settings" content="${new URL(base).origin}" data-service="mock" data-template="mock" data-key="mock"></head>`,
          ),
        });
      return route.continue();
    });
    await t.addInitScript(() => {
      window.calls = 0;
      window.fetch = async (url, init) => {
        if (
          !url.startsWith("https://api.emailjs.com/") ||
          JSON.parse(init.body).user_id !== "mock"
        )
          throw Error("unexpected call");
        const values = JSON.parse(init.body).template_params;
        if (
          values.from_name !== "Preview visitor" ||
          values.email !== values.from_email ||
          values.to_name !== "Yashwanth" ||
          values.from_email !== "demo@example.invalid" ||
          !values.message.includes("Demo only") ||
          !values.message.includes("local mock submission")
        )
          throw Error("incorrect template mapping");
        window.calls++;
        await new Promise((r) => setTimeout(r, 450));
        return window.calls === 1
          ? new Response("failed", { status: 500 })
          : new Response("OK", { status: 200 });
      };
    });
    await t.goto(base);
    await t.locator(".letter summary").click();
    const submit = t.locator(".note button");
    await submit.click();
    assert.equal(await t.evaluate(() => window.calls), 0);
    for (const [name, text] of Object.entries({
      from_name: "Preview visitor",
      from_email: "demo@example.invalid",
      subject: "Demo only",
      message: "This is a local mock submission.",
    }))
      await t.locator('[name="' + name + '"]').fill(text);
    await submit.click();
    await t.evaluate(() => document.querySelector(".note").requestSubmit());
    assert.ok(await submit.isDisabled());
    await t.getByText(/Delivery couldn/).waitFor();
    assert.equal(await t.evaluate(() => window.calls), 1);
    await t.waitForTimeout(2000);
    await submit.click();
    await t.getByText(/Message sent/).waitFor();
    await t.locator("a[download]").first().click();
    assert.match(await t.locator(".bye span").textContent(), /reaching out/);
    if (engine === chromium)
      await t.locator("#contact").screenshot({ path: "qa/mock-success.png" });
    console.log(
      engine.name(),
      "mock only, invalid form, busy lock, failure, retry, success priority passed",
    );
    await ctx.close();
    const context = await b.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    page.on("pageerror", (e) => issues.push(e.message));
    for (const width of [1440, 800, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const name of pages) {
        await page.goto(base + name + ".html");
        if (!(await page.locator("html.day").count())) {
          if (width === 1440 && name === "index")
            await page.locator(".theme").click();
          else issues.push("day persistence");
        }
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        if (
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          issues.push([engine.name(), width, name, "overflow"]);
        if (engine === chromium && width !== 320) {
          await page.screenshot({
            path: "qa/day-" + name + "-" + width + ".png",
            fullPage: true,
          });
          if (width === 800) {
            await page.locator(".theme").click();
            await page.screenshot({
              path: "qa/" + name + "-800.png",
              fullPage: true,
            });
            await page.locator(".theme").click();
          }
          if (width === 390 || width === 1440) {
            const a = await new AxeBuilder({ page })
              .withTags([
                "wcag2a",
                "wcag2aa",
                "wcag21a",
                "wcag21aa",
                "wcag22aa",
              ])
              .analyze();
            for (const v of a.violations)
              issues.push([name, width, v.id, v.nodes.map((n) => n.target)]);
          }
          if (name === "index") {
            await page.locator(".letter summary").click();
            await page
              .locator("#contact")
              .screenshot({ path: "qa/contact-" + width + ".png" });
            await page.locator(".category select").selectOption("Cameras");
            await page.locator(".lab button").nth(1).click();
            await page.locator(".bonus input").check();
            await page
              .locator(".lab")
              .screenshot({ path: "qa/cameras-" + width + ".png" });
          }
        }
      }
      console.log(engine.name(), width, JSON.stringify(issues).slice(0, 380));
    }
    await context.close();
  } finally {
    await b.close();
  }
}
console.log(JSON.stringify(issues));
assert.deepEqual(issues, []);
