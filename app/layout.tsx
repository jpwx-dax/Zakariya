import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/400-italic.css";
import "./globals.css";
import { site } from "@/lib/data";

const siteUrl = "https://zakariya-sayed-portfolio.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zakariya Sayed — Marketing Manager",
    template: "%s — Zakariya Sayed",
  },
  description:
    "Portfolio of Zakariya Sayed, a Mumbai brand and digital marketing manager with 6+ years across brand building, social media, SEO, e-commerce and operations. Case studies: Pepperfry, Army Industries, Inverness, Hanan Jafry, Spykar and Patanwala.",
  keywords: [
    "Zakariya Sayed",
    "Digital Marketing",
    "Business Operations",
    "Brand Building",
    "Performance Marketing",
    "E-commerce",
    "Content Strategy",
    "Procurement",
    "Mumbai",
  ],
  authors: [{ name: "Zakariya Sayed" }],
  creator: "Zakariya Sayed",
  openGraph: {
    title: "Zakariya Sayed — Marketing Manager",
    description:
      "Case studies from Army Industries, Spykar, Inverness and more.",
    url: siteUrl + "/",
    siteName: "Zakariya Sayed",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://zakariya-sayed-portfolio.netlify.app/og.png", width: 1200, height: 630, alt: "Zakariya Sayed, Marketing Manager" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://zakariya-sayed-portfolio.netlify.app/og.png"],
    title: "Zakariya Sayed — Marketing Manager",
    description:
      "Case studies from Army Industries, Spykar, Inverness and more.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  url: siteUrl + "/",
  sameAs: [site.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
