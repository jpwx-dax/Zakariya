import Nav from "@/components/Nav";
import DropHero from "@/components/DropHero";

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
