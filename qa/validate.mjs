// Run from the source root after npm run build. Local requests only.
import { createServer } from "node:http";
import { readFileSync as read, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
const conf = JSON.parse(read("vercel.json"));
const test = "https://www.yashwanth-a-kosuru.com";
const run = (env, site) =>
  execFileSync(process.execPath, ["release.mjs"], {
    env: {
      ...process.env,
      VERCEL_ENV: env,
      SITE_ORIGIN: site,
      EMAILJS_ENABLED: "false",
    },
    stdio: "pipe",
  });
assert.throws(() => run("production", "http://invalid.local/path"));
run("production", test);
const doc = (f) => read("public/" + f, "utf8");
const resume = "Yashwanth_AK_Resume.pdf";
assert.deepEqual(read("public/" + resume), read("assets/" + resume));
assert.deepEqual(read("dist/" + resume), read("assets/" + resume));
assert.ok(
  !readdirSync("public").some(
    (f) =>
      f.startsWith(".") ||
      /\.(docx|ts|mjs|map|zip)$/.test(f) ||
      (f.endsWith(".pdf") && f !== resume),
  ),
);
assert.ok(!doc("index.html").includes("contact-settings"));
assert.throws(() =>
  execFileSync(process.execPath, ["release.mjs"], {
    env: {
      VERCEL_ENV: "production",
      SITE_ORIGIN: test,
      EMAILJS_ENABLED: "true",
      EMAILJS_CONTROLS_APPROVED: "true",
    },
    stdio: "pipe",
  }),
);
const dummy = {
  EMAILJS_CONTROLS_APPROVED: "true",
  EMAILJS_ENABLED: "true",
  EMAILJS_SERVICE_ID: "service_demo",
  EMAILJS_TEMPLATE_ID: "template_demo",
  EMAILJS_PUBLIC_KEY: "demo",
};
execFileSync(process.execPath, ["release.mjs"], {
  env: {
    ...dummy,
    EMAILJS_CONTROLS_APPROVED: "false",
    VERCEL_ENV: "production",
    EMAILJS_ORIGIN: test,
  },
});
assert.ok(
  !doc("index.html").includes("contact-settings") &&
    doc("index.html").includes("contact-draft"),
);
for (const mode of ["preview", "production"]) {
  execFileSync(process.execPath, ["release.mjs"], {
    env: { ...dummy, VERCEL_ENV: mode, EMAILJS_ORIGIN: test, SITE_ORIGIN: "" },
    stdio: "pipe",
  });
  assert.equal(
    doc("index.html").includes("contact-settings"),
    mode === "production",
  );
  assert.ok(doc("index.html").includes("noindex"));
  assert.ok(!existsSync("public/sitemap.xml"));
}
for (const env of ["preview", "production"]) {
  execFileSync(process.execPath, ["release.mjs"], {
    env: { ...dummy, VERCEL_ENV: env, SITE_ORIGIN: test },
    stdio: "pipe",
  });
  assert.equal(
    doc("index.html").includes("contact-settings"),
    env === "production",
  );
}
execFileSync(process.execPath, ["release.mjs"], {
  env: { VERCEL_ENV: "production" },
});
assert.ok(!doc("index.html").includes("contact-settings"));
assert.ok(doc("index.html").includes("contact-draft"));
assert.throws(() =>
  execFileSync(process.execPath, ["release.mjs"], {
    env: {
      ...dummy,
      VERCEL_ENV: "production",
      EMAILJS_ORIGIN: "https://yashwanth-a-kosuru.com",
    },
    stdio: "pipe",
  }),
);
console.log(
  "R3 identity, deployment exclusions, disabled and mock configuration gates passed",
);
const pages = readdirSync("public").filter(
  (f) => f.endsWith(".html") && f !== "404.html",
);
assert.equal(pages.length, 6);
assert.equal(doc("sitemap.xml").match(/<loc>/g).length, 6);
assert.ok(
  doc("robots.txt").includes(
    "User-agent: GPTBot\nUser-agent: ClaudeBot\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: *\nAllow: /",
  ),
);
assert.ok(doc("robots.txt").includes(test + "/sitemap.xml"));
for (const page of pages) {
  const url = test + "/" + (page === "index.html" ? "" : page),
    html = doc(page);
  assert.ok(doc("sitemap.xml").includes("<loc>" + url + "</loc>"));
  for (const s of [
    'rel="canonical" href="' + url + '"',
    'property="og:url" content="' + url + '"',
    'property="og:image" content="' + test + '/share.jpg"',
    "twitter:card",
    "og:description",
    "og:title",
    'rel="icon"',
  ])
    assert.ok(html.includes(s), s);
  assert.ok(!html.includes("noindex"));
  assert.match(html, /<title>[^<]*Yashwanth A Kosuru[^<]*<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.equal(
    (html.match(/href="Yashwanth_AK_Resume.pdf" download/g) || []).length,
    2,
  );
  if (page === "index.html" || page === "ybuy.html")
    assert.ok(
      html.includes(
        'href="https://ybuy.yashwanth-a-kosuru.com" target="_blank" rel="noopener noreferrer"',
      ),
    );
}
assert.ok(doc("404.html").includes("noindex"));
console.log(
  "Configured SEO for six pages, excluded 404, rejected invalid origin",
);
const types = {
  html: "text/html",
  css: "text/css",
  js: "text/javascript",
  svg: "image/svg+xml",
  woff2: "font/woff2",
  pdf: "application/pdf",
  jpg: "image/jpeg",
  webp: "image/webp",
};
const server = createServer((req, res) => {
  const item = req.url === "/" ? "index.html" : req.url.slice(1);
  const file =
    /^[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(item) && existsSync("public/" + item)
      ? item
      : "404.html";
  for (const { key, value } of conf.headers[0].headers)
    res.setHeader(key, value);
  res.writeHead(file === item ? 200 : 404, {
    "Content-Type": types[file.split(".").pop()],
  });
  res.end(read("public/" + file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = "http://127.0.0.1:" + server.address().port;
try {
  for (const engine of [chromium, firefox, webkit]) {
    const b = await engine.launch(
      engine === chromium ? { executablePath: process.env.CHROME } : {},
    );
    try {
      const p = await b.newPage();
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      p.on("console", (m) => {
        if (/content.security.policy|blocked by csp/i.test(m.text()))
          errors.push(m.text());
      });
      await p.addInitScript(() => {
        window.blocks = [];
        document.addEventListener("securitypolicyviolation", (e) =>
          window.blocks.push(e.violatedDirective),
        );
      });
      for (const f of [...pages, "nested/deep/missing"]) {
        const res = await p.goto(base + "/" + f);
        assert.equal(res.status(), f.includes("/") ? 404 : 200);
        assert.ok(res.headers()["content-security-policy"]);
        await p.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        assert.deepEqual(await p.evaluate(() => window.blocks), []);
        assert.equal(await p.locator("img:not([alt])").count(), 0);
        assert.ok(await p.locator("html.ready").count());
      }
      await p.locator("main a").click();
      await p.waitForURL("**/index.html");
      assert.ok(await p.locator(".discovery").isVisible());
      for (const [name, w, h] of [
        ["mark.svg", 32, 32],
        ["share.jpg", 1200, 630],
      ]) {
        const dims = await p.evaluate(async (name) => {
          const i = new Image();
          i.src = name;
          await i.decode();
          return [i.naturalWidth, i.naturalHeight];
        }, name);
        if (name.endsWith(".jpg")) assert.deepEqual(dims, [w, h]);
        else assert.ok(dims[0] > 0);
      }
      assert.deepEqual(errors, []);
      console.log(
        engine.name(),
        "headers, assets, alt attributes, direct routes, deep 404 recovery, interaction, icon and share dimensions passed",
      );
    } finally {
      await b.close();
    }
  }
} finally {
  server.close();
  run("preview", test);
}
assert.ok(
  !existsSync("public/sitemap.xml") &&
    doc("robots.txt").includes("Disallow: /") &&
    pages.every((f) => doc(f).includes("noindex")),
);
run("production", "");
assert.ok(
  !existsSync("public/sitemap.xml") && doc("index.html").includes("noindex"),
);
console.log(
  "Preview override and explicitly blank production origin remain non-indexable",
);
