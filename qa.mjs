import { chromium, firefox, webkit } from "playwright";
import { writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { stories } from "./stories.mjs";
import { AxeBuilder } from "@axe-core/playwright";
const base =
  "http://127.0.0.1:" + (process.env.PORTFOLIO_QA_PORT ?? "48173") + "/";
const results = [],
  errors = [];
for (const engine of [chromium, firefox, webkit]) {
  const browser = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME } : {},
  );
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const width of [1440, 390, 320, 741, 768, 920, 1024, 1920]) {
    await page.setViewportSize({ width, height: width > 900 ? 930 : 844 });
    for (const name of ["index", ...stories.map((s) => s[0]), "404"]) {
      await page.goto(base + (name === "index" ? "" : `${name}.html`));
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      const stats = await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0];
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          title: document.title,
          loadMs: Math.round(nav.duration),
          bytes: performance
            .getEntriesByType("resource")
            .concat(nav)
            .reduce(
              (n, r) =>
                n + ("encodedBodySize" in r ? Number(r.encodedBodySize) : 0),
              0,
            ),
          fonts: [...document.fonts].map((f) => f.status),
        };
      });
      assert.equal(await page.locator("h1").count(), 1);
      assert.ok(
        await page.locator('meta[property="og:title"]').getAttribute("content"),
      );
      assert.ok(
        await page.locator('meta[name="description"]').getAttribute("content"),
      );
      if (stats.overflow) errors.push([name, width, stats.overflow]);
      if (width === 1440 || width === 390) {
        if (engine === chromium)
          await page.screenshot({
            path: `qa/${name}-${width}.png`,
            fullPage: true,
          });
        if (engine === chromium) {
          const audit = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          if (audit.violations.length)
            errors.push([
              name,
              width,
              audit.violations.map((v) => [v.id, v.nodes[0].target]),
            ]);
          Object.assign(stats, {
            axePassed: audit.passes.length,
            axeIncomplete: audit.incomplete.map((v) => [
              v.id,
              v.nodes.map((node) => node.target),
            ]),
          });
        }
      }
      results.push({
        browser: browser.version(),
        engine: engine.name(),
        width,
        name,
        ...stats,
      });
    }
  }
  await page.goto(base);
  await page.keyboard.press(
    engine === webkit && process.platform === "darwin" ? "Alt+Tab" : "Tab",
  );
  assert.equal(
    await page.evaluate(() => document.activeElement?.textContent),
    "Skip to content",
  );
  await page.screenshot({ path: `qa/focus-${engine.name()}.png` });
  await page.keyboard.press("Enter");
  await page.waitForURL("**#main");
  page.setDefaultTimeout(5000);
  for (const keyboard of [false, true]) {
    const width = keyboard ? 1440 : 390;
    await page.setViewportSize({ width, height: keyboard ? 900 : 844 });
    await page.goto(base);
    /** @param {string} selector @param {number} n */
    const use = async (selector, n = 0) => {
      const item = page.locator(selector).nth(n);
      if (keyboard) {
        await item.focus();
        await item.press("Enter");
      } else await item.click();
    };
    /** @param {string} name @param {string} selector */
    const capture = async (name, selector) => {
      if (engine === chromium)
        await page
          .locator(selector)
          .screenshot({ path: `qa/${name}-${width}.png` });
    };
    for (const hash of ["work", "systems", "about", "late", "contact"]) {
      await use(`header a[href$="#${hash}"]`);
      await page.waitForURL(`**#${hash}`);
    }
    await use(".end a");
    await page.waitForURL("**#top");
    await use(".actions a", 0);
    await page.waitForURL("**#work");
    await use(".actions a", 1);
    await page.waitForURL("**#contact");
    for (const selector of ["header a[download]", "footer a[download]"]) {
      const [dl] = await Promise.all([
        page.waitForEvent("download"),
        use(selector),
      ]);
      assert.deepEqual(
        readFileSync(await dl.path()),
        readFileSync("dist/Yashwanth_AK_Resume.pdf"),
      );
    }
    await use(".spot");
    await page.waitForURL("**#compare");
    await page.locator(".category select").selectOption("Cameras");
    await use(".lab button", 1);
    assert.equal(await page.locator("[data-model]").textContent(), "Vista");
    await page.locator(".category select").selectOption("Headphones");
    for (const n of [1, 2, 0]) {
      await use(".waypoints button", n);
      assert.ok(
        await page
          .locator(".stops>div")
          .nth(n)
          .evaluate((x) => x.classList.contains("chosen")),
      );
      if (n === 2) await capture("journey", "#about");
      await use(".shortcuts a", n);
      await page.waitForURL(
        `**/${["migration", "federation", "orders"][n]}.html`,
      );
      await page.goBack();
      await page.locator("body").focus();
    }
    await use(".stops a");
    await page.waitForURL("**#shelf");
    await use(".postcard");
    assert.equal(
      await page.locator(".shore").getAttribute("aria-hidden"),
      "false",
    );
    await capture("sunset", "#late");
    await use(".painting");
    assert.equal(
      await page.locator(".shore").getAttribute("aria-hidden"),
      "true",
    );
    await capture("room", "#late");
    for (const [i, mode] of /** @type {[number,string][]} */ ([
      [0, "anime"],
      [0, "film"],
      [1, "vinyl"],
      [2, "game"],
      [0, "anime"],
    ])) {
      await use(".toys button", i);
      assert.equal(await page.locator(".den").getAttribute("data-mode"), mode);
      assert.equal(
        await page.locator(".toys button").nth(i).getAttribute("aria-pressed"),
        "true",
      );
      await capture(mode, "#late");
    }
    assert.equal(
      await page
        .locator(".track .guide")
        .evaluate((e) => getComputedStyle(e).animationName),
      "none",
    );
    await use(".painting");
    await use(".postcard");
    assert.ok(await page.locator(".weather").isHidden());
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await use(".weather");
    await use(".toys button", 1);
    assert.equal(
      await page
        .locator(".record")
        .evaluate((e) => getComputedStyle(e).animationPlayState),
      "paused",
    );
    assert.equal(
      await page
        .locator(".track .guide")
        .evaluate((e) => getComputedStyle(e).animationPlayState),
      "paused",
    );
    const snow = page.locator("canvas.snow");
    await snow.scrollIntoViewIfNeeded();
    const snapshot = () =>
      snow.evaluate((e) => /** @type {HTMLCanvasElement} */ (e).toDataURL());
    const frozen = await snapshot();
    await page.waitForTimeout(200);
    assert.ok(frozen === (await snapshot()), "snow kept moving during pause");
    await use(".weather");
    await page.waitForTimeout(380);
    assert.ok(frozen !== (await snapshot()), "snow did not resume");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(120);
    const quiet = await snapshot();
    await page.waitForTimeout(200);
    assert.ok(quiet === (await snapshot()), "reduced motion");
    for (const s of [".lab", ".gallery", ".track"]) {
      const count = s === ".track" ? 5 : 3;
      for (let i = 1; i <= count; i++) {
        const n = i % count;
        await use(`${s} button`, n);
        assert.equal(
          await page.locator(`${s} button`).nth(n).getAttribute("aria-pressed"),
          "true",
        );
        if (s === ".lab")
          assert.equal(
            await page.locator("[data-model]").textContent(),
            ["Range", "Air", "Core"][n],
          );
        else
          assert.ok(
            await page
              .locator(s === ".gallery" ? "figure" : ".layer")
              .nth(n)
              .isVisible(),
          );
        if (n === 1 || (s === ".gallery" && n === 2))
          await capture(`${s.slice(1)}${n}`, s === ".track" ? "#systems" : s);
      }
    }
    for (const sel of [".chart details", ".projects details"]) {
      for (let i = 0; i < (await page.locator(sel).count()); i++) {
        const item = page.locator(sel).nth(i);
        const was = await item.evaluate((e) => e.hasAttribute("open"));
        await use(`${sel} summary`, i);
        assert.notEqual(
          await item.evaluate((e) => e.hasAttribute("open")),
          was,
        );
        await use(`${sel} summary`, i);
        assert.equal(await item.evaluate((e) => e.hasAttribute("open")), was);
      }
    }
    await use(".copy");
    await page.waitForFunction(() =>
      Boolean(document.querySelector("output")?.textContent),
    );
    console.log(
      engine.name(),
      width,
      await page.locator("output").textContent(),
    );
    assert.equal(
      await page.locator(".reach a").first().getAttribute("href"),
      "mailto:kosuruyashwanth@gmail.com",
    );
    for (const [id] of stories) {
      await page.goto(base);
      const link = `main :is(.copyblock,.projects) a[href="${id}.html"]`;
      if (!(await page.locator(link).isVisible()))
        await use(".projects summary", id === "orders" ? 2 : 1);
      await use(link);
      await page.waitForURL(`**/${id}.html`);
      if (id === "listing") await use(".chart summary");
      if (id === "ybuy") await use(".lab button", 2);
      await use(".next");
      await use("article a");
      await page.waitForURL("**/index.html#work");
    }
    await use(".logo");
    await page.waitForURL("**/index.html");
    console.log(engine.name(), keyboard ? "keyboard" : "pointer", "passed");
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(base);
  if (engine === chromium) {
    for (const width of [390, 741, 800, 920, 1440]) {
      await page.setViewportSize({ width, height: 940 });
      await page.screenshot({ path: `qa/ambience-${width}.png` });
    }
  }
  await page.locator(".spot").first().hover();
  assert.equal(
    await page
      .locator(".spot")
      .first()
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  await page.screenshot({ path: `qa/hover-${engine.name()}.png` });
  await page.locator(".lab button").nth(1).click();
  await page.waitForTimeout(540);
  assert.notEqual(
    await page
      .locator(".phones")
      .evaluate((e) => getComputedStyle(e).transform),
    "none",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await page
      .locator(".phones")
      .evaluate((e) => getComputedStyle(e).transitionDuration),
    "0s",
  );
  await page.goto(new URL("./dist/index.html", import.meta.url).href);
  await page.locator(".lab button").nth(2).click();
  assert.equal(await page.locator("[data-model]").textContent(), "Core");
  await page.locator('.copyblock a[href="ybuy.html"]').click();
  await page.waitForURL("**/ybuy.html");
  await page.locator("article a").first().click();
  await page.waitForURL("**/index.html#work");
  const plain = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  await plain.goto(base);
  assert.equal(
    await plain
      .locator(".snow")
      .first()
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  const missing = await browser.newPage({
    viewport: { width: 390, height: 844 },
  });
  await missing.route("**/room-0.webp", (r) => r.abort());
  await missing.goto(base);
  await missing.waitForSelector(".scene .unavailable");
  await missing.locator(".actions a").first().click();
  await missing.waitForURL("**#work");
  console.log("Intentionally missing hero image retained navigation");
  assert.equal(await plain.locator(".layer:visible").count(), 5);
  assert.equal(await plain.locator("figure:visible").count(), 3);
  await plain.locator(".copyblock a[href='listing.html']").click();
  await plain.waitForURL("**/listing.html");
  console.log("Static fallback passed");
  await browser.close();
  console.log(engine.name(), "file preview and motion passed");
}
writeFileSync("qa/results.json", JSON.stringify({ results, errors }, null, 2));
console.log(results.length, "renders", JSON.stringify(errors));
assert.deepEqual(errors, []);
