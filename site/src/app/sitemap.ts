import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BUSINESS.url, changeFrequency: "weekly", priority: 1 },
    { url: `${BUSINESS.url}/request`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
