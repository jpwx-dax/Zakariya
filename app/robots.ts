import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://zakariya-sayed-portfolio.netlify.app/sitemap.xml",
  };
}
