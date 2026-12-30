// Run from repository root after npm run build. All browser requests are intercepted.
const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  { execFileSync } = require("node:child_process"),
  { AxeBuilder } = require("@axe-core/playwright"),
  { topics, retrieve } = require("../lib/portfolio.cjs");
const origin = "https://www.yashwanth-a-kosuru.com",
  shots = process.env.AFTER_SHOTS;
const questions = [
  "Are you available for freelance work?",
  "Do you accept short-term contracts?",
  "Can I work with you on a project?",
  "What kind of projects can you help with?",
  "How can I contact you?",
];
for (const q of questions)
  assert.equal(retrieve(q, topics)[0]?.url, "#contact");
const release = (approved) =>
  execFileSync(process.execPath, ["release.mjs"], {
    env: {
      VERCEL_ENV: "production",
      EMAILJS_ENABLED: "true",
      EMAILJS_ORIGIN: origin,
      EMAILJS_CONTROLS_APPROVED: String(approved),
      EMAILJS_PUBLIC_KEY: "mock",
      EMAILJS_SERVICE_ID: "mock",
      EMAILJS_TEMPLATE_ID: "mock",
    },
  });
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    for (const approved of [false, true]) {
      release(approved);
      for (const width of [390, 1440]) {
        let requests = 0,
          errors = [];
        const context = await browser.newContext({
          viewport: { width, height: width === 390 ? 844 : 900 },
          colorScheme: width === 390 ? "light" : "dark",
        });
        const p = await context.newPage();
        p.setDefaultTimeout(5000);
        p.on("pageerror", (e) => errors.push(e.message));
        await p.route("**/*", async (r) => {
          const u = new URL(r.request().url());
          if (u.origin === "https://api.emailjs.com") {
            requests++;
            const params = r.request().postDataJSON().template_params;
            assert.equal(params.email, "visitor@example.invalid");
            await new Promise((res) => setTimeout(res, 300));
            return r.fulfill({
              status: requests === 1 ? 429 : 200,
              body: requests === 2 ? "unconfirmed" : "OK",
            });
          }
          if (![origin, "https://yashwanth-a-kosuru.com"].includes(u.origin))
            return r.abort();
          const f = "public/" + (u.pathname.slice(1) || "index.html");
          if (!fs.existsSync(f)) return r.abort();
          return r.fulfill({ path: f });
        });
        await p.goto(origin);
        const click = async (s) => p.locator(s).first().click();
        if (!approved) {
          await click(".letter summary");
          assert.equal(await p.textContent(".note button"), "Open email draft");
          assert.equal(requests, 0);
          await context.close();
          continue;
        }
        await p.waitForTimeout(700);
        const left = async () =>
          p.locator(".friend").evaluate((e) => e.getBoundingClientRect().left);
        const x = await left();
        if (shots)
          await p.screenshot({
            path: shots + "/hero" + width + ".jpg",
            quality: 87,
          });
        await click(".friend");
        for (const q of questions) {
          await p.fill("#mini input", q);
          await p.press("#mini input", "Enter");
          await p.waitForFunction(
            (n) =>
              document.querySelectorAll(
                '#mini .conversation a[href="#contact"]',
              ).length >= n,
            questions.indexOf(q) + 1,
          );
        }
        if (shots)
          await p.screenshot({ path: shots + "/chat" + width + ".jpg" });
        await p.locator("#mini .conversation a").last().click();
        await p.waitForTimeout(1000);
        await p.locator(".letter summary").press("Enter");
        await p.evaluate(() => {
          const el = document.querySelector(".letter");
          window.scrollTo({
            top:
              el.getBoundingClientRect().top +
              scrollY -
              (innerWidth < 600 ? 125 : 220),
            behavior: "instant",
          });
        });
        await p.waitForTimeout(800);
        assert.ok((await left()) > x);
        if (shots)
          await p.screenshot({ path: shots + "/form" + width + ".jpg" });
        assert.equal(await p.locator(".note :required").count(), 2);
        await click(".note button");
        assert.equal(requests, 0);
        await p.fill("[name=from_email]", "visitor@example.invalid");
        await p.fill("[name=message]", "Test");
        for (let n = 1; n <= 3; n++) {
          await click(".note button");
          await p.evaluate(() =>
            document.querySelector(".note").requestSubmit(),
          );
          await p.waitForFunction(
            () => !document.querySelector(".note button").disabled,
          );
          assert.equal(requests, n);
          assert.equal(
            (await p.innerText(".notice")).includes("accepted"),
            n === 3,
          );
          if (n < 3) await p.waitForTimeout(2100);
        }
        await p.locator(".usage summary").press("Enter");
        assert.equal(
          await p.evaluate(() => document.documentElement.scrollWidth),
          width,
        );
        const axe = await new AxeBuilder({ page: p })
          .include("footer")
          .analyze();
        console.log(
          width,
          axe.violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target.join(" ")).slice(0, 3),
          ]),
        );
        assert.equal(axe.violations.length, 0);
        await click(".theme");
        await p.goto("https://yashwanth-a-kosuru.com/");
        assert.equal(await p.textContent(".note button"), "Open email draft");
        assert.deepEqual(errors, []);
        await context.close();
      }
    }
  } finally {
    await browser.close();
    execFileSync(process.execPath, ["release.mjs"], {
      env: { VERCEL_ENV: "preview" },
    });
  }
})();
