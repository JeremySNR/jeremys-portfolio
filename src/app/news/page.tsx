import { pageMetadata, PageSchema } from "@/utils/seo";
import { news } from "@/resources";
export const metadata = pageMetadata(news);

export default function News() {
  return (
    <div className="press-index">
      <PageSchema page={news} type="CollectionPage" />

      <header>
        <h1 className="broadcast-title">
          Travel press
        </h1>
        <p className="index-intro">
          {news.intro}
        </p>
      </header>

      <PressList items={news.items.filter(item => item.tag === "Travel")} />
      <details className="earlier-writing">
        <summary>Earlier coverage and recognition</summary>
        <PressList items={news.items.filter(item => item.tag !== "Travel")} />
      </details>
    </div>
  );
}

function PressList({ items }: { items: typeof news.items }) {
  return (
    <ul className="press-list">
      {items.map((item) => (
        <li key={item.link}>
          <a href={item.link}>
            <span className="archive-meta">{[item.tag, item.date].filter(Boolean).join(" · ")}</span>
            <strong>{item.outlet}</strong>
            <span className="press-headline">{item.title}</span>
            <span className="press-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
