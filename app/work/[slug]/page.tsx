import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import { getCase, work } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCase(params.slug);
  if (!c) return {};
  return { title: `${c.brand}: ${c.title}`, description: c.challenge };
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();
  const i = work.findIndex((w) => w.slug === c.slug);
  const next = work[(i + 1) % work.length];

  return (
    <>
      <Nav home={false} />
      <main className="container-x py-8 sm:py-12">
        <Link href="/" className="text-sm text-paper/60 hover:text-paper">
          ← All work
        </Link>

        <header className="mt-8 max-w-5xl">
          <span className="inline-block rounded-full px-3 py-1 text-xs font-medium" style={{ background: c.accent, color: c.accentText }}>
            {c.kind}
          </span>
          <p className="mt-6 font-display text-2xl font-bold text-paper/70">{c.brand}</p>
          <h1 className="display mt-2 text-5xl sm:text-7xl">{c.title}</h1>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div>
              <dt className="eyebrow">Role</dt>
              <dd className="mt-1">{c.role}</dd>
            </div>
            <div>
              <dt className="eyebrow">When</dt>
              <dd className="mt-1">{c.period}</dd>
            </div>
            <div>
              <dt className="eyebrow">Where</dt>
              <dd className="mt-1">{c.context}</dd>
            </div>
          </dl>
        </header>

        {c.metrics && (
          <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {c.metrics.map((m) => (
              <div key={m.label} className="rounded-3xl bg-[#1A1A1A] p-5 sm:p-6">
                <p className="font-display text-3xl font-bold sm:text-4xl">{m.value}</p>
                <p className="mt-2 text-sm text-paper/60">{m.label}</p>
              </div>
            ))}
          </div>
        )}

        <section className="mt-12 grid gap-3 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#1A1A1A] p-6 sm:p-8">
            <h2 className="eyebrow">The challenge</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-paper/85">{c.challenge}</p>
          </div>
          <div className="rounded-3xl bg-[#1A1A1A] p-6 sm:p-8">
            <h2 className="eyebrow">What I did</h2>
            <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-paper/80">
              {c.did.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-paper p-6 text-ink sm:p-8">
            <h2 className="eyebrow text-ink/60">The result</h2>
            <p className="mt-4 font-serif text-2xl italic leading-snug">{c.result}</p>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="display text-4xl sm:text-5xl">The work</h2>
            <p className="hidden text-sm text-paper/50 sm:block">Swipe or use the arrows. Tap a slide to view it full screen.</p>
          </div>
          <Gallery slides={c.slides} />
        </section>

        <div className="mt-10 flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-paper/70">
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-6 border-t border-white/10 pt-10"
        >
          <div>
            <p className="eyebrow">Next project</p>
            <p className="display mt-3 text-4xl transition group-hover:text-accent sm:text-6xl">{next.brand}</p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-paper text-xl text-ink transition group-hover:bg-accent group-hover:text-white">
            →
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
