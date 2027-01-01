import { test, expect } from "@playwright/test";

test("search metadata and feed agree with the public pages", async ({ page, request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const urls = await page.evaluate(xml => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    return Array.from(document.querySelectorAll("loc"), element => element.textContent);
  }, await sitemap.text());
  expect(urls.map(url => new URL(url).pathname)).toContain("/work/clip-forge");
  for (const url of urls) expect(new URL(url).origin).toBe("https://www.jeremysaiport.com");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: https://www.jeremysaiport.com/sitemap.xml");
  const feed = await request.get("/api/rss");
  expect(feed.headers()["content-type"]).toContain("application/rss+xml");
  const articles = await page.evaluate(xml => {
    const document = new DOMParser().parseFromString(xml, "application/xml");
    if (document.querySelector("parsererror")) throw new Error("Invalid RSS XML");
    return Array.from(document.querySelectorAll("item > link"), element => element.textContent);
  }, await feed.text());
  // The new series may launch before Jeremy publishes the first recording.
  const index = await request.get("/blog");
  const seriesUrls = await page.evaluate(html => Array.from(
    new DOMParser().parseFromString(html, "text/html").querySelectorAll(".series-list li > a"),
    link => link.getAttribute("href"),
  ), await index.text());
  expect(articles.map(url => new URL(url).pathname).sort()).toEqual(seriesUrls.sort());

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
    const author = info.schema.mainEntity || info.schema.author;
    expect(author["@id"]).toBe("https://www.jeremysaiport.com/about#jeremy-smith");
    expect(author.sameAs).toContain("https://www.itt.co.uk/jeremy-smith");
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


test("the travel series leads to trade coverage and retains the writing archive", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI in travel.");
  await page.getByText("Earlier essays on AI and policy", { exact: true }).click();
  const essay = page.locator("#archive li a").first();
  await essay.click();
  await expect(page.getByRole("link", { name: "Writing archive" })).toBeVisible();
  await page.goto("/news");
  await expect(page.locator("header + .press-list")).toContainText("Travel Weekly");
  await expect(page.locator("header + .press-list")).not.toContainText("AI Steve");
  await page.getByText("Earlier coverage and recognition", { exact: true }).click();
  await expect(page.locator(".earlier-writing")).toContainText("AI Steve");
});

test("home and about connect Jeremy’s current role with his projects", async ({ page }) => {
  for (const path of ["/", "/about"]) {
    await page.goto(path);
    const role = "Head of AI Enablement at Travel Counsellors";
    await expect(page.locator("body")).toContainText(role);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", new RegExp(role));
    const link = page.getByRole("link", { name: /Jez Ships Stuff/ });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "https://jezshipsstuff.xyz/");
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());
    const author = schema.mainEntity ?? schema.author;
    expect(author.jobTitle).toBe("Head of AI Enablement");
    expect(author.worksFor.name).toBe("Travel Counsellors");
    expect(schema.mentions.creator["@id"]).toBe(author["@id"]);
  }
});
