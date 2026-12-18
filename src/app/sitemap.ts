import type { MetadataRoute } from "next";

import { artist } from "@/content/artist";
import { works } from "@/content/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = artist.siteUrl;
  const pages = ["", "/works", "/studio", "/about", "/contact"].map((p) => ({
    url: `${base}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const workPages = works.map((w) => ({
    url: `${base}/works/${w.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [`${base}${w.image.src}`],
  }));
  return [...pages, ...workPages];
}
