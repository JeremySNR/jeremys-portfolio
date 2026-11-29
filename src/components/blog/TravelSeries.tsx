import Link from "next/link";
import { channels, pillars } from "@/resources/travel";
import { getTravelPosts } from "@/utils/utils";
import { formatDate } from "@/utils/formatDate";

export function ChannelLinks() {
  return (
    <div className="channel-links">
      <a href={channels.linkedIn}>Follow Jeremy on LinkedIn</a>
      {channels.tiktok && <a href={channels.tiktok}>Follow Jeremy on TikTok</a>}
    </div>
  );
}

export function TravelSeries({ limit }: { limit?: number }) {
  const posts = getTravelPosts();
  return (
    <>
      {!posts.length ? (
        <p className="series-intro">The first recording will appear here once it’s published.</p>
      ) : limit ? (
        <PieceList posts={posts.slice(0, limit)} />
      ) : (
        (["video", "article"] as const).map(format => {
          const pieces = posts.filter(post => post.metadata.format === format);
          return pieces.length > 0 && (
            <section key={format} aria-labelledby={format}>
              <h2 id={format}>{format === "video" ? "Short videos" : "Monthly articles"}</h2>
              <PieceList posts={pieces} />
            </section>
          );
        })
      )}
      <ChannelLinks />
    </>
  );
}

function PieceList({ posts }: { posts: ReturnType<typeof getTravelPosts> }) {
  return (
    <ul className="series-list">
      {posts.map(({ slug, metadata }) => (
        <li key={slug}>
          <span className="archive-meta">
            {pillars[metadata.pillar!].title} · {metadata.format === "video" ? "Short video" : "Article"} ·{" "}
            <time dateTime={metadata.publishedAt}>{formatDate(metadata.publishedAt)}</time>
          </span>
          <Link href={`/blog/${slug}`} prefetch={false}>{metadata.title}</Link>
          <p>{metadata.summary}</p>
        </li>
      ))}
    </ul>
  );
}
