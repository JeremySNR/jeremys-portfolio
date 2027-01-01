import { employer, jobTitle, projects } from "@/resources/person";
import type { Metadata } from "next";
import { baseURL, person, social } from "@/resources";

type Page = {
  path: string;
  title: string;
  description: string;
  image?: string;
  canonical?: string;
  publishedAt?: string;
};

const absolute = (path: string) => new URL(path, baseURL).href;

function shareImage(page: Page) {
  return absolute(page.image || `/api/og/generate?title=${encodeURIComponent(page.title)}`);
}

export function pageMetadata(page: Page): Metadata {
  const canonical = absolute(page.canonical || page.path);
  const image = shareImage(page);
  return {
    metadataBase: new URL(baseURL),
    title: page.title,
    description: page.description,
    authors: [{ name: person.name, url: absolute("/about") }],
    alternates: {
      canonical,
      types: { "application/rss+xml": absolute("/api/rss") },
    },
    openGraph: {
      ...(page.publishedAt
        ? { type: "article", publishedTime: page.publishedAt, authors: [absolute("/about")] }
        : { type: "website" }),
      locale: "en_GB",
      siteName: person.name,
      title: page.title,
      description: page.description,
      url: canonical,
      images: [{ url: image, alt: page.title }],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [image] },
  };
}

type PageType = "WebPage" | "ProfilePage" | "CollectionPage" | "ImageGallery" | "BlogPosting" | "Article";

export function PageSchema({ page, type = "WebPage" }: { page: Page; type?: PageType }) {
  const url = absolute(page.canonical || page.path);
  const profile = {
    "@type": "Person",
    "@id": absolute("/about#jeremy-smith"),
    name: person.name,
    alternateName: "The AI Travel Guy",
    jobTitle,
    worksFor: { "@type": "Organization", name: employer },
    url: absolute("/about"),
    image: absolute(person.avatar),
    sameAs: [
      ...social.filter(({ name }) => name === "GitHub" || name === "LinkedIn").map(({ link }) => link),
      "https://www.itt.co.uk/jeremy-smith",
    ],
    knowsAbout: ["AI in travel", "Travel AI", "Travel technology", "AI adoption"],
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    url,
    name: page.title,
    description: page.description,
    image: shareImage(page),
    inLanguage: "en-GB",
    ...((type === "ProfilePage" || page.path === "/") && {
      mentions: { "@type": "WebSite", "@id": `${projects.url}#site`, ...projects, creator: { "@id": profile["@id"] } },
    }),
    ...(page.publishedAt && { headline: page.title, datePublished: page.publishedAt, mainEntityOfPage: url }),
    ...(type === "ProfilePage" ? { mainEntity: profile } : { author: profile }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
