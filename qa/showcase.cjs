const { chromium } = require("playwright"),
  assert = require("node:assert/strict"),
  url = require("url").pathToFileURL(
    require("path").resolve(process.env.PREVIEW || "public") + "/",
  ).href;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME });
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 850 } });
    p.setDefaultTimeout(6500);
    const external = [];
    await p.route(/^https?:/, (r) => {
      external.push(r.request().url());
      return r.abort();
    });
    for (const page of ["index", "ybuy"]) {
      await p.goto(url + page + ".html");
      const visit = p.locator("a.visit25");
      assert.equal(await visit.count(), 1);
      assert.equal(
        await visit.getAttribute("href"),
        "https://ybuy.yashwanth-a-kosuru.com",
      );
      assert.equal(await visit.getAttribute("target"), "_blank");
      assert.equal(await visit.getAttribute("rel"), "noopener noreferrer");
      if (page === "index") {
        assert.deepEqual(await p.locator(".languages span").allTextContents(), [
          "English",
          "Professional proficiency",
          "Telugu",
          "Native",
          "Hindi",
          "Proficient",
        ]);
        assert.deepEqual(
          await p
            .locator(".note [required]")
            .evaluateAll((es) => es.map((e) => e.name).sort()),
          ["from_email", "message"],
        );
        await p.locator(".friend").click();
        for (const [question, text] of [
          ["How does YBuy work?", "weighted preferences"],
          ["How does it handle new categories?", "publishing"],
          ["Why does YBuy use AI?", "coverage first"],
          ["How are products ranked in YBuy?", "eligibility rules"],
        ]) {
          await p.fill("#question", question);
          await p.press("#question", "Enter");
          await p.getByText(text, { exact: false }).last().waitFor();
        }
      } else {
        assert.equal(await p.locator(".pipeline").count(), 2);
        assert.equal(await p.locator(".station").count(), 13);
        await p.getByText("The thinking behind YBuy").waitFor();
      }
    }
    assert.deepEqual(external, []);
    console.log(
      "Home, case links, language order, required fields, offline Mini Yash, two workflows and no network passed",
    );
  } finally {
    await b.close();
  }
})();
