import { getPosts } from "@/utils/utils";
import { baseURL, blog, person } from "@/resources";

export const dynamic = "force-static";

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function GET() {
  const posts = getPosts(["src", "app", "blog", "posts"])
    .sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
  const author = xml(`${person.email} (${person.name})`);
  const items = posts.map(({ slug, metadata }) => {
    const url = xml(new URL(`/blog/${slug}`, baseURL).href);
    return `<item>
      <title>${xml(metadata.title)}</title><link>${url}</link><guid>${url}</guid>
      <pubDate>${new Date(metadata.publishedAt).toUTCString()}</pubDate>
      <description>${xml(metadata.summary)}</description><author>${author}</author>
      ${metadata.tag ? `<category>${xml(metadata.tag)}</category>` : ""}
      ${metadata.image ? `<media:thumbnail url="${xml(new URL(metadata.image, baseURL).href)}" />` : ""}
    </item>`;
  });
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${xml(blog.title)}</title><link>${baseURL}/blog</link>
    <description>${xml(blog.description)}</description><language>en-GB</language>
    ${posts.length ? `<lastBuildDate>${new Date(posts[0].metadata.publishedAt).toUTCString()}</lastBuildDate>` : ""}
    <atom:link href="${baseURL}/api/rss" rel="self" type="application/rss+xml" />
    <managingEditor>${author}</managingEditor>
    <image><url>${xml(new URL(person.avatar, baseURL).href)}</url><title>${xml(blog.title)}</title><link>${baseURL}/blog</link></image>
    ${items.join("\n")}
  </channel>
</rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
