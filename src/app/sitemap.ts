import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getStories } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const all = await getStories();
  const pages = ["", "/services", "/media", "/about", "/inquire"]
    .concat(all.length ? ["/work"] : [])
    .map((p) => ({ url: `${site.url}${p}` }));
  const stories = all.map((s) => ({
    url: `${site.url}/work/${s.slug}`,
    lastModified: new Date(`${s.date}T12:00:00`),
  }));
  return [...pages, ...stories];
}
