import type { MetadataRoute } from "next";
import { work } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://jpwx-dax.github.io/Zakariya";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...work.map((w) => ({ url: `${base}/work/${w.slug}/`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
