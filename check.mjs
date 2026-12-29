import { compareHero } from "./compare-hero.mjs";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import config from "./next.config.mjs";
const host = process.env.SITE_URL || "http://127.0.0.1:3210";
const browser = await chromium.launch({ channel: "chrome" });
async function checkPage(path, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 } });
  try {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === host
        ? route.continue()
        : route.abort(),
    );
    await page.goto(host + path);
    await page.evaluate(() => document.fonts.ready);
    assert.match(
      await page
        .locator("footer")
        .evaluate((el) => getComputedStyle(el).backgroundImage),
      /footer-bg\.webp/,
    );
    const overrides = await page.evaluate(() =>
      Array.from(
        document.querySelector('link[rel="stylesheet"][href$="theme.css"]')
          .sheet.cssRules,
      ).flatMap((rule) => Array.from(rule.style)),
    );
    const paletteProperties = new Set([
      "background-color",
      "background-image",
      "mix-blend-mode",
      "color",
      "border-top-color",
      "border-left-color",
      "border-right-color",
      "border-bottom-color",
    ]);
    assert.deepEqual(
      overrides.filter(
        (prop) => !prop.startsWith("--") && !paletteProperties.has(prop),
      ),
      [],
    );
    const home = path === "/";
    if (home) {
      await page.waitForSelector(".owl-testimonial.owl-loaded");
      assert.equal(await page.locator(".owl-loaded").count(), 2);
      assert.equal(await page.locator("a[href^='/packages/']").count(), 7);
      assert.equal(
        await page.locator(".desktopPackagess li:visible").count(),
        width < 768 ? 5 : 12,
      );
      assert.match(
        await page.evaluate(
          () =>
            getComputedStyle(document.querySelector(".main-banner"), "::after")
              .backgroundImage,
        ),
        /main-banner\.webp/,
      );
      assert.equal(await page.locator(".hero-work").count(), 0);
      const tint = await page.locator(".main-banner").evaluate((el) => {
        const bg = getComputedStyle(el);
        return [
          bg.backgroundColor,
          bg.backgroundImage,
          getComputedStyle(el, "::after").mixBlendMode,
        ];
      });
      assert.equal(tint[0], "rgb(36, 4, 73)");
      assert.match(tint[1], /radial-gradient/);
      assert.equal(tint[2], "lighten");
      await compareHero(page, width);
    } else {
      assert.ok((await page.locator(".feat").count()) > 0);
    }
    const button = page.locator(home ? "#asdasd" : ".package-card .various");
    const styles = await button.evaluate((el) => [
      getComputedStyle(el).backgroundImage,
      getComputedStyle(el).backgroundColor,
      getComputedStyle(document.body).fontFamily,
    ]);
    assert.match(styles[0], /linear-gradient/);
    assert.equal(styles[1], "rgb(27, 44, 92)");
    assert.match(styles[2], /Onest/);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    assert.ok(
      await page.evaluate(() =>
        Array.from(document.images).every((i) => i.naturalWidth > 0),
      ),
    );
    await page.waitForFunction(() => window.jQuery?.fancybox);
    await button.click({ timeout: 4000 });
    await page
      .locator("#popupform")
      .waitFor({ state: "visible", timeout: 3000 });
    assert.deepEqual(errors, []);
    console.log("Passed", path, width);
  } finally {
    await page.close();
  }
}
try {
  const pages = new Set(
    (await config.rewrites())
      .map((r) => r.destination)
      .filter((path) => path !== "/package"),
  );
  for (const path of pages)
    await Promise.all(
      (path === "/" ? [320, 390, 768, 992, 1280, 1440] : [390, 1440]).map(
        (width) => checkPage(path, width),
      ),
    );
} finally {
  await browser.close();
}
