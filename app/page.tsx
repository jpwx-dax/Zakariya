import type { Metadata } from "next";
import Nav from "@/components/Nav";
import DropHero from "@/components/DropHero";

export const metadata: Metadata = {
  alternates: { canonical: "https://zakariya-sayed-portfolio.netlify.app/" },
};

// One screen, no scrolling: just the name and the cards. Work, About and
// Contact each live on their own page.
export default function Home() {
  return (
    <>
      <Nav />
      <main className="fixed inset-0 overflow-hidden">
        <DropHero />
      </main>
    </>
  );
}
