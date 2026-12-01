import { test, expect } from "@playwright/test";

// Measure the painted foreground and its nearest opaque surface. Counting
// links alone missed the previous yellow-on-yellow and blue-on-blue regressions.
async function unreadableText(page) {
  return page.evaluate(() => {
    function luminance(rgb) {
      const linear = rgb.map(value => {
        const s = value / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    }

    const failures = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent.trim();
      const el = walker.currentNode.parentElement;
      if (!text || !el || el.closest("script, style, .sr-only, .skip-link")) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      if (!range.getBoundingClientRect().width || !el.checkVisibility({ visibilityProperty: true })) continue;
      const style = getComputedStyle(el);
      let parent = el;
      while (parent) {
        const bg = getComputedStyle(parent).backgroundColor;
        if (bg.startsWith("rgb(")) {
          const tones = [bg, style.color].map(color => luminance(color.match(/[\d.]+/g).map(Number)));
          const ratio = (Math.max(...tones) + .05) / (Math.min(...tones) + .05);
          if (ratio < 4.5) failures.push({ text: text.slice(0, 65), ratio: ratio.toFixed(2) });
          break;
        }
        parent = parent.parentElement;
      }
    }
    return failures;
  });
}

for (const colorScheme of ["light", "dark"]) {
  for (const width of [393, 1440]) {
    test(`homepage text is legible in ${colorScheme} at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", colorScheme);
      await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Jeremy Smith, The AI Travel Guy");
      const portrait = page.locator(".hero-art img");
      await expect.poll(() => portrait.evaluate(image => image.currentSrc)).toContain(
        width < 700 ? "/broadcast/jeremy-smith-mobile." : "/broadcast/jeremy-smith-hero.",
      );
      await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/jeremy-smith-share\.jpg\?v=studio$/);
      const series = page.getByRole("region", { name: "Watch & read." });
      await expect(series.getByText("Inside the work", { exact: true })).toBeVisible();
      await expect(series.getByText("This week’s news", { exact: true })).toBeVisible();
      await expect(series.getByText("How to", { exact: true })).toBeVisible();
      const follow = series.getByRole("link", { name: "Follow Jeremy on LinkedIn" });
      await expect(follow).toHaveAttribute("href", /linkedin\.com\/in\/jsmithsales/);
      await follow.focus();
      await follow.hover();
      if (width < 700) await page.locator(".mobile-nav summary").click();
      expect(await unreadableText(page)).toEqual([]);
    });
  }
}

test("desktop opening waits for a delayed portrait and runs once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(/\/broadcast\/jeremy-smith-hero(?:@2x)?\.(avif|webp)(?:\?.*)?$/, async route => {
    await gate;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hero = page.locator(".broadcast-hero");
  await expect(hero).not.toHaveAttribute("data-on-air", "");
  release();
  await expect(hero).toHaveAttribute("data-on-air", "");
  await expect.poll(() => page.locator(".hero-art").evaluate(el =>
    getComputedStyle(el, "::after").animationName)).toBe("print-pass");
  if (await page.locator("#series .series-list").count()) {
    await hero.getByRole("link", { name: "Watch & read" }).click();
    await expect(page).toHaveURL(/#series$/);
  } else {
    await expect(hero.getByRole("link", { name: "Follow on LinkedIn" })).toHaveAttribute("href", /linkedin\.com\/in\/jsmithsales/);
  }
});

test("reduced motion leaves the artwork and copy static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-intro h1")).toBeVisible();
  await expect(page.locator(".hero-art img")).toHaveCSS("animation-name", "none");
  expect(await page.locator(".hero-art").evaluate(el =>
    getComputedStyle(el, "::after").animationName)).toBe("none");
});


test("travel coverage survives a live theme toggle and a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".travel-reporting li a").first()).toHaveCSS("color", "rgb(255, 207, 52)");
});

test("the snug code example remains legible after syntax highlighting", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/work/snug");
  await expect(page.locator("pre .token").first()).toBeVisible();
  expect(await unreadableText(page)).toEqual([]);
});

for (const { width, scale, art } of [
  { width: 1440, scale: 2, art: "hero" },
  { width: 393, scale: 3, art: "mobile" },
]) {
  test(`the ${art} portrait supplies enough pixels at ${scale}×`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({
      baseURL, viewport: { width, height: 900 }, deviceScaleFactor: scale,
    });
    try {
      await page.goto("/");
      const image = page.locator(".hero-art img");
      await expect.poll(() => image.evaluate(el => el.currentSrc)).toContain(`jeremy-smith-${art}@2x.`);
      const dimensions = await image.evaluate(async el => {
        const bitmap = await createImageBitmap(await (await fetch(el.currentSrc)).blob());
        const available = bitmap.width;
        bitmap.close();
        return { available, required: el.clientWidth * devicePixelRatio };
      });
      expect(dimensions.available).toBeGreaterThanOrEqual(dimensions.required);
    } finally {
      await page.close();
    }
  });
}
