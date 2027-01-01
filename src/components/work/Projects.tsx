import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/utils/utils";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  selected?: string[];
  showActions?: boolean;
  headingLevel?: "h2" | "h3";
}

export function Projects({ range, exclude = [], selected, showActions = false, headingLevel: Heading = "h3" }: ProjectsProps) {
  const projects = getPosts(["src", "app", "work", "projects"])
    .filter((post) => !exclude.includes(post.slug))
    .sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
  const selection = selected
    ? selected.flatMap((slug) => projects.filter((post) => post.slug === slug))
    : projects;
  const items = range ? selection.slice(range[0] - 1, range[1]) : selection;

  return (
    <div className="project-grid">
      {items.map(({ slug, metadata }) => (
        <div className="project-entry" key={slug}>
          <Link href={`/work/${slug}`} prefetch={false} className="project-link">
            {metadata.images[0] && (
              <div className="project-art">
                <Image
                  src={metadata.images[0]}
                  fill
                  unoptimized={metadata.images[0].startsWith("/broadcast/projects/")}
                  alt=""
                  sizes="(max-width: 600px) 100vw, (max-width: 940px) 50vw, 33vw"
                />
              </div>
            )}
            <div className="project-meta">
              {metadata.tag || metadata.publishedAt.slice(0, 4)}
              <span>{showActions && "Read story "}<span aria-hidden>→</span></span>
            </div>
            <Heading className="project-title">{metadata.title.split(":")[0]}</Heading>
            <p>{metadata.summary}</p>
          </Link>
          {showActions && metadata.link && metadata.linkLabel && (
            <a className="project-action" href={metadata.link}>{metadata.linkLabel} <FiArrowUpRight aria-hidden="true" style={{ verticalAlign: "middle" }} /></a>
          )}
        </div>
      ))}
    </div>
  );
}
