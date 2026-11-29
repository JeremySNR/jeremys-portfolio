import { pageMetadata, PageSchema } from "@/utils/seo";
import { news } from "@/resources";
export const metadata = pageMetadata(news);

export default function News() {
  return (
    <div className="press-index">
      <PageSchema page={news} type="CollectionPage" />

      <header>
        <h1 className="broadcast-title">
          In the news
        </h1>
        <p className="index-intro">
          {news.intro}
        </p>
      </header>

      <ul className="press-list">
        {news.items.map((item) => (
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
    </div>
  );
}
