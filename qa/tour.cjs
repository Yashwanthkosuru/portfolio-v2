const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  const output = path.resolve(process.env.OUT || ".cache/v22");
  fs.mkdirSync(output, { recursive: true });
  try {
    const viewport = { width: 1360, height: 800 };
    const context = await b.newContext({
      colorScheme: "dark",
      viewport,
      recordVideo: { dir: output, size: viewport },
    });
    const p = await context.newPage();
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(6000);
    const wait = (n) => p.waitForTimeout(n * 1000);
    const shot = (name) =>
      p.screenshot({ path: path.join(output, name + ".jpg"), quality: 86 });
    await p.goto(pathToFileURL(path.resolve("public/index.html")).href);
    const pixels = () =>
      p.locator("canvas.snow").evaluate((el) => el.toDataURL());
    await wait(1);
    let start = await pixels();
    await p.hover(".mug");
    await wait(1);
    await shot("warm");
    await p.click(".mug");
    await wait(1);
    await shot("steam");
    await p.mouse.move(30, 230);
    await wait(2);
    assert.notEqual(start, await pixels());
    await p.click(".weather");
    start = await pixels();
    await wait(1);
    assert.equal(start, await pixels());
    await p.click(".weather");
    await wait(22);
    await shot("buildup");
    await wait(4);
    await shot("release");
    await wait(12);
    await shot("residual");
    await p.click(".theme");
    await wait(0.58);
    await shot("transition");
    await wait(1);
    await p.click(".friend");
    await p.fill("#question", "How does YBuy work?");
    await p.press("#question", "Enter");
    await p.locator(".conversation a").waitFor();
    await wait(2);
    await shot("guide");
    await p.keyboard.press("Escape");
    await p
      .locator(".borough")
      .evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "smooth" }),
      );
    await wait(1);
    for (const id of ["ui", "db", "jobs", "api", "ai"]) {
      const btn = p.locator("[data-node=" + id + "]");
      await btn.click();
      await wait(0.8);
      assert.equal(await btn.getAttribute("aria-pressed"), "true");
    }
    await shot("lab");
    await p.evaluate(() => document.querySelector(".theme").click());
    await wait(1.5);
    for (let i = 0; i < 3; i++) {
      await p.locator(".traces button").nth(i).click();
      await wait(2);
      await shot("trace" + i);
      await wait([6, 7, 9][i]);
      assert.equal(
        await p.locator(".traces li.now").innerText(),
        await p.locator(".traces li").last().innerText(),
      );
    }
    assert.deepEqual(errors, []);
    await context.close();
    console.log(
      "Full cycles, coffee, pause, themes, conversation, 5 buildings and 3 complete traces passed.",
    );
  } finally {
    await b.close();
  }
})();
