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
    assert.ok(await page.locator(".site-footer").isVisible());
    assert.equal(
      await page.locator('.site-footer a[href="/#packages"]').count(),
      1,
    );
    assert.match(
      await page.locator(".footer-cta-band h2").innerText(),
      /Your Next Business Milestone/,
    );
    const home = path === "/";
    if (home) {
      const reviews = page.locator("#reviews article");
      assert.equal(await reviews.count(), 6);
      assert.equal(await reviews.locator("h4").count(), 6);
      assert.equal(await reviews.locator("h3").count(), 6);
      assert.equal(
        await page.locator("#reviews .subhead").textContent(),
        "Testimonials",
      );
      assert.match(await reviews.first().innerText(), /Michael Bennett/);
      assert.match(await reviews.last().innerText(), /Olivia Carter/);
      assert.ok(await page.locator("#reviews-notice").isVisible());
      assert.ok(await reviews.first().isVisible());
      assert.equal(await page.locator('footer a[href="/#reviews"]').count(), 1);
      await page.waitForSelector(".mobilePackages.owl-loaded", {
        state: "attached",
        timeout: 5000,
      });
      assert.equal(await page.locator(".mobilePackages .owl-stage").count(), 1);
      assert.equal(await page.locator("a[href^='/packages/']").count(), 7);
      assert.equal(
        await page.locator(".desktopPackagess li:visible").count(),
        width < 768 ? 5 : 12,
      );
      assert.equal(await page.locator(".logo-banner h4").count(), 0);
      assert.equal(
        await page.locator(".desktopPackages [data-chat]").count(),
        6,
      );
      assert.equal(
        await page.locator(".contact-options [data-chat]").count(),
        2,
      );
      assert.equal(
        await page.locator(".cp-total .lft-side strong").innerText(),
        "50% OFF",
      );
      assert.ok(await page.locator(".combo-pack-area").isVisible());
      assert.equal(await page.locator(".cp-list li").count(), 41);
      assert.ok(await page.locator(".our-cta").isVisible());
      assert.equal(
        await page.locator(".img-choice img").getAttribute("src"),
        "/assets/images/novapro-showcase.png",
      );
      assert.match(
        await page
          .locator(".main-banner")
          .evaluate((el) => getComputedStyle(el).backgroundImage),
        /hero-bg\.jpg/,
      );
      const headline = await page.locator(".info-banner h1").textContent();
      assert.equal(
        headline.trim(),
        "Custom Websites Built Around Your Business From $199",
      );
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
