import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://jpwx-dax.github.io/Zakariya/sitemap.xml",
  };
}
