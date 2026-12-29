import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const fonts = readFileSync("app/fonts.css", "utf8")
  .split("@media")[0]
  .replaceAll("@fontsource", "http://mirror.test/node_modules/@fontsource");

async function measure(page) {
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => {
    const banner = document.querySelector(".main-banner");
    const bg = getComputedStyle(banner, "::after");
    const selectors = [
      "header",
      ".main-banner",
      ".info-banner h1",
      ".info-banner h1 span",
      ".info-banner p",
      ".info-banner .btn",
      ".logo-banner img",
      ".main-banner .form-wrap",
      ".main-banner h2",
      ".main-banner input:not([type=hidden])",
      ".main-banner textarea",
      ".packages",
    ];
    return {
      artwork: [bg.width, bg.height, bg.backgroundPosition, bg.backgroundSize],
      elements: selectors.flatMap((selector) =>
        Array.from(document.querySelectorAll(selector), (el) => {
          const { x, y, width, height } = el.getBoundingClientRect();
          return {
            selector,
            x,
            y,
            width,
            height: selector === ".packages" ? undefined : height,
          };
        }),
      ),
    };
  });
}

export async function compareHero(page, width) {
  const original = await page.context().browser().newPage();
  try {
    await original.setViewportSize(page.viewportSize());
    await original.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (route.request().resourceType() === "script") return route.abort();
      if (u.hostname === "fonts.googleapis.com")
        return route.fulfill({ contentType: "text/css", body: fonts });
      if (
        u.hostname === "cdnjs.cloudflare.com" &&
        u.pathname.includes("/webfonts/")
      )
        return route.fulfill({
          path:
            "node_modules/@fortawesome/fontawesome-free/webfonts/" +
            u.pathname.split("/").pop(),
          headers: { "Access-Control-Allow-Origin": "*" },
        });
      if (u.hostname !== "mirror.test") return route.abort();
      return route.fulfill({ path: u.pathname.slice(1) });
    });
    await original.goto(
      "http://mirror.test/www.webdesigntorque.com/lp2/index.html",
    );
    const expected = await measure(original);
    const actual = await measure(page);
    assert.deepEqual(actual, expected);
    console.log(
      "Matched original at",
      width,
      "px. Hero height",
      expected.elements[1].height,
    );
  } finally {
    await original.close();
  }
}
