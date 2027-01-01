import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";
import { pillars, type TravelPillar } from "@/resources/travel";

type Team = {
  name: string;
  role: string;
  avatar: string;
  linkedIn: string;
};

type Metadata = {
  title: string;
  publishedAt: string;
  summary: string;
  image?: string;
  coverAlt?: string;
  images: string[];
  tag?: string;
  team: Team[];
  link?: string;
  linkLabel?: string;
  /** Where the post was synced from, e.g. "github-blog" */
  source?: string;
  /** Original URL when the post was first published elsewhere */
  canonical?: string;
  approved?: boolean;
  pillar?: TravelPillar;
  format?: "video" | "article";
  linkedin?: string;
  tiktok?: string;
  linkedinArticle?: string;
};

import { notFound } from "next/navigation";

function getMDXFiles(dir: string) {
  if (!fs.existsSync(dir)) {
    notFound();
  }

  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string) {
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const rawContent = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(rawContent);

  const metadata: Metadata = {
    title: data.title || "",
    publishedAt: data.publishedAt,
    summary: data.summary || "",
    image: data.image || "",
    coverAlt: data.coverAlt,
    images: data.images || [],
    tag: data.tag,
    team: data.team || [],
    link: data.link || "",
    linkLabel: data.linkLabel,
    source: data.source || "",
    canonical: data.canonical || "",
    approved: data.approved === true,
    pillar: data.pillar,
    format: data.format,
    linkedin: data.linkedin,
    tiktok: data.tiktok,
    linkedinArticle: data.linkedinArticle,
  };

  return { metadata, content };
}

const getMDXData = cache((dir: string) => {
  const mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
});

export function getPosts(customPath = ["", "", "", ""]) {
  const postsDir = path.join(process.cwd(), ...customPath);
  return [...getMDXData(postsDir)];
}

export const getTravelPosts = cache(() => {
  const posts = getPosts(["src", "content", "travel"]).filter(({ metadata }) => metadata.approved);
  for (const { slug, metadata: m } of posts) {
    if (!m.pillar || !Object.hasOwn(pillars, m.pillar) || !["video", "article"].includes(m.format || "")) {
      throw new Error(`Check the pillar and format of approved travel piece "${slug}".`);
    }
    if (!m.title || !m.summary || typeof m.publishedAt !== "string" || !Number.isFinite(Date.parse(m.publishedAt))) {
      throw new Error(`Add a title, summary and quoted publication date to "${slug}".`);
    }
    const links = [m.linkedin, m.tiktok, m.linkedinArticle, m.canonical].filter(Boolean);
    if (!(m.linkedin || m.tiktok) || links.some(url => typeof url !== "string" || (!URL.canParse(url) || new URL(url).protocol !== "https:"))) {
      throw new Error(`Add a public HTTPS recording link and check the publication URLs for "${slug}".`);
    }
  }
  return posts.sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
});

export const getBlogPosts = cache(() => {
  const posts = [...getTravelPosts(), ...getPosts(["src", "app", "blog", "posts"])];
  if (new Set(posts.map(post => post.slug)).size !== posts.length) {
    throw new Error("Each travel piece and archived essay needs its own URL slug.");
  }
  return posts;
});
