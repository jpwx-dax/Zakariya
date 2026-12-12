import type { MetadataRoute } from "next";
import { work } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://zakariya-sayed-portfolio.netlify.app";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/contact/`, changeFrequency: "yearly", priority: 0.7 },
    ...work.map((w) => ({ url: `${base}/work/${w.slug}/`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
