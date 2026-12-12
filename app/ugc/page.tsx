import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import UgcVideo from "@/components/UgcVideo";
import IgReel from "@/components/IgReel";
import { ugc } from "@/lib/data";

export const metadata: Metadata = {
  title: "UGC & On Camera",
  alternates: { canonical: "https://zakariya-sayed-portfolio.netlify.app/ugc/" },
  description: "Brand films and UGC with Zakariya Sayed on camera.",
};

export default function UgcPage() {
  const [lead, ...rest] = ugc.films;
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-36 sm:px-8 sm:pt-28">
        <Link href="/work/" className="text-sm text-white/75 hover:text-white">← All work</Link>
        <div className="mt-6 grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="inline-block rounded-full border-2 border-ink bg-[#FF9F6B] px-3 py-1 text-sm font-semibold text-ink">
              {ugc.role}
            </span>
            <h1 className="mt-5 font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">{ugc.title}</h1>
            <p className="mt-5 max-w-md text-lg text-white/85">{ugc.intro}</p>
            <p className="mt-3 text-sm text-white/60">Tap a video to play it with sound.</p>
          </div>
          <UgcVideo {...lead} role={ugc.role} big />
        </div>
        <h2 className="mt-20 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">More films</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-3">
          {rest.map((f) => (
            <UgcVideo key={f.id} {...f} role={ugc.role} />
          ))}
        </div>

        <h2 className="mt-20 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Brand reels</h2>
        <p className="mt-2 text-white/70">Instagram reels open on Instagram.</p>
        <div className="mt-8 grid justify-items-center gap-8 sm:grid-cols-2 sm:justify-items-start lg:grid-cols-3">
          {ugc.flipkart.map((f) => (
            <div key={f.id} className="w-full max-w-[320px]">
              <UgcVideo {...f} role={ugc.role} />
            </div>
          ))}
          {ugc.onCam.map((r) => (
            <IgReel key={r.id} {...r} role={ugc.role} />
          ))}
          {ugc.made.map((r) => (
            <IgReel key={r.id} {...r} role="Shot & edited by me" />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
