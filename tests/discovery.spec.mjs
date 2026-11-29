import { test, expect } from "@playwright/test";

test("search metadata and feed agree with the public pages", async ({ page, request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const urls = await page.evaluate(xml => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    return Array.from(document.querySelectorAll("loc"), element => element.textContent);
  }, await sitemap.text());
  expect(urls.map(url => new URL(url).pathname)).toContain("/work/clip-forge");
  const feed = await request.get("/api/rss");
  expect(feed.headers()["content-type"]).toContain("application/rss+xml");
  const articles = await page.evaluate(xml => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    if (document.querySelector("parsererror")) throw new Error("Invalid RSS XML");
    return Array.from(document.querySelectorAll("item > link"), element => element.textContent);
  }, await feed.text());
  expect(articles.length).toBeGreaterThan(0);

  for (const url of new Set([...urls, ...articles])) {
    const response = await request.get(new URL(url).pathname);
    expect(response.status(), url).toBe(200);
    const info = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return {
        canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        ogUrl: doc.querySelector('meta[property="og:url"]')?.content,
        schema: JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent),
        h1: doc.querySelectorAll("h1").length,
        title: doc.title,
        description: doc.querySelector('meta[name="description"]')?.content,
      };
    }, await response.text());
    expect(info.h1, url).toBe(1);
    expect(info.title, url).toBeTruthy();
    expect(info.description, url).toBeTruthy();
    expect(new URL(info.schema.url).href, url).toBe(new URL(info.canonical).href);
    expect(new URL(info.ogUrl).href, url).toBe(new URL(info.canonical).href);
    if (urls.includes(url)) {
      expect(new URL(info.canonical).href).toBe(url);
    } else {
      expect(new URL(info.canonical).origin).not.toBe(new URL(url).origin);
    }
  }
  expect((await request.get("/work/missing-case-study")).status()).toBe(404);
});

test("gallery previews load and open a larger image on demand", async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.goto("/gallery");
  const photo = page.locator(".archive-photo").first();
  await expect(photo.locator("dialog img")).toHaveCount(0);
  await expect.poll(() => photo.locator("button img").evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await photo.getByRole("button", { name: /^Enlarge/ }).click();
  await expect(photo.getByRole("dialog")).toBeVisible();
  await expect.poll(() => photo.locator("dialog img").evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await expect(photo.getByRole("button", { name: /^Enlarge/ })).toBeFocused();
});
