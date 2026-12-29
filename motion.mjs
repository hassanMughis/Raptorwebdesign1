import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 1024, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    const host = process.env.SITE_URL || "http://127.0.0.1:3210";
    await page.route("**/*", (route) =>
      route.request().url().startsWith(host) ? route.continue() : route.abort(),
    );
    await page.goto(host);
    await page.waitForFunction(
      () => typeof window.checkHeaderSticky === "function",
      null,
      { timeout: 5000 },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    for (const y of [300, 0]) {
      const frames = await page.evaluate(async (y) => {
        const header = document.querySelector("#myHeader"),
          logo = header.querySelector(".logo img");
        const frames = [];
        const start = performance.now();
        scrollTo(0, y);
        do {
          await new Promise(requestAnimationFrame);
          frames.push([
            header.getBoundingClientRect().height,
            logo.getBoundingClientRect().width,
            Number(getComputedStyle(header, "::before").opacity),
          ]);
        } while (performance.now() - start < 500);
        return frames;
      }, y);
      console.log("Header transition", width, y, frames[0], frames.at(-1));
      assert.equal(frames.at(-1)[2], y ? 1 : 0);
      assert.ok(frames.some((f) => f[2] > 0 && f[2] < 1));
      const widths = frames.map((f) => f[1]);
      const min = Math.min(...widths),
        max = Math.max(...widths);
      if (max - min > 1)
        assert.ok(widths.some((w) => w > min + 0.5 && w < max - 0.5));
      for (let i = 1; i < frames.length; i++)
        assert.ok((frames[i][0] - frames[i - 1][0]) * (y ? -1 : 1) >= -0.1);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
