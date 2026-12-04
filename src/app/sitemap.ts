import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { categories } from "@/content/categories";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/news", "/about", "/contact", "/advertise", "/privacy", "/kholofelo", "/kholofelo/how-it-works", "/kholofelo/find-a-trial", "/kholofelo/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...categories.map((c) => ({ url: `${site.url}/news/category/${c.slug}` })),
    ...articles.map((a) => ({ url: `${site.url}/news/${a.slug}`, lastModified: a.date })),
  ];
}
