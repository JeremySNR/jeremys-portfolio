import type { MetadataRoute } from "next";
import { getBlogPosts, getPosts } from "@/utils/utils";
import { baseURL, protectedRoutes, routes } from "@/resources/once-ui.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = Object.entries(routes)
    .filter(([, enabled]) => enabled)
    .map(([path]) => path);

  for (const [section, directory] of [["blog", "posts"], ["work", "projects"]] as const) {
    if (!routes[`/${section}`]) continue;
    const posts = section === "blog" ? getBlogPosts() : getPosts(["src", "app", section, directory]);
    for (const { slug, metadata } of posts) {
      const path = `/${section}/${slug}`;
      if (!metadata.canonical || new URL(metadata.canonical, baseURL).href === new URL(path, baseURL).href) {
        paths.push(path);
      }
    }
  }

  return paths
    .filter((path) => !protectedRoutes[path as keyof typeof protectedRoutes])
    .map((path) => ({ url: new URL(path, baseURL).href }));
}
