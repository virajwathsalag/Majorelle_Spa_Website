import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [{ url: site.url }];
  if (site.arabicReviewed) pages.push({ url: `${site.url}/ar` });
  return pages;
}
