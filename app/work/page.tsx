import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { tiles, ugc } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "https://zakariya-sayed-portfolio.netlify.app/work/" },
  description: "Case studies: Army Industries and Pepperfry, Inverness, Patanwala, Spykar and Hanan Jafry.",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 sm:pt-24">
        <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-10 pt-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <h1 className="font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">Work</h1>
          {/* UGC sits apart from the brand case studies, beside the heading */}
          <Link
            href="/ugc/"
            className="group flex items-center gap-4 rounded-3xl border-[3px] border-ink bg-[#FF9F6B] p-3 pr-5 text-ink shadow-[6px_6px_0_#14141A] transition hover:-translate-y-0.5 sm:max-w-md"
          >
            <span className="relative h-24 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-ink bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://drive.google.com/thumbnail?id=${ugc.films[0].id}&sz=w300`}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 grid place-items-center text-lg text-white drop-shadow">▶</span>
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-wider">UGC &amp; On Camera</span>
              <span className="mt-1 block font-display text-2xl font-extrabold leading-tight tracking-tight">Brand films &amp; reels</span>
              <span className="mt-1 block text-sm text-ink/75">Amadeo, Flipkart, Physio Mee, Patanwala</span>
            </span>
            <span className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-white shadow-[3px_3px_0_#14141A]">↗</span>
          </Link>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 sm:pb-20">
          <ol className="border-t-2 border-white/25">
            {tiles.filter((c) => c.slug !== "ugc").map((c, i) => (
              <li key={c.slug} className="border-b-2 border-white/25">
                <Link
                  href={c.href}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_1fr_auto]"
                >
                  <span className="text-sm text-white/60">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-4xl font-extrabold tracking-tight transition group-hover:text-lime sm:text-6xl">
                    {c.brand}
                  </span>
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink text-ink shadow-[3px_3px_0_#14141A] transition group-hover:-translate-y-0.5"
                    style={{ background: c.card }}
                  >
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <Footer />
    </>
  );
}
