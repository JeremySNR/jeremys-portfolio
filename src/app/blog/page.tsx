import Link from "next/link";
import { TravelSeries } from "@/components/blog/TravelSeries";
import { blog, home } from "@/resources";
import { getPosts, getTravelPosts } from "@/utils/utils";
import { pageMetadata, PageSchema } from "@/utils/seo";

export const metadata = pageMetadata(blog);

export default function Blog() {
  const archive = getPosts(["src", "app", "blog", "posts"]).sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
  return (
    <div className="series-index">
      <PageSchema page={blog} type="CollectionPage" />
      <h1 className="broadcast-title">AI in travel.</h1>
      <p className="index-intro">Watch the short videos or read the point in Jeremy’s own words. The monthly articles go deeper into one of those recordings.</p>
      <TravelSeries />
      {!getTravelPosts().length && <p>In the meantime, <Link href="/news">read the travel trade’s coverage of Jeremy’s work</Link>.</p>}
      <details className="earlier-writing" id="archive">
        <summary>Earlier essays on AI and policy</summary>
        <ul>
          {archive.map(({ slug, metadata }) => <li key={slug}><Link href={`/blog/${slug}`}>{metadata.title}</Link></li>)}
          {home.essays?.items.map(essay => <li key={essay.link}><a href={essay.link}>{essay.title} (LinkedIn)</a></li>)}
        </ul>
      </details>
    </div>
  );
}
