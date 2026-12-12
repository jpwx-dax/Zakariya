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
  return { title: `${c.brand}: ${c.title}`, description: c.challenge, alternates: { canonical: `https://zakariya-sayed-portfolio.netlify.app/work/${c.slug}/` } };
}

const box = "rounded-3xl border-[3px] border-ink p-6 text-ink shadow-[6px_6px_0_#14141A] sm:p-8";

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = getCase(params.slug);
  if (!c) notFound();
  const i = work.findIndex((w) => w.slug === c.slug);
  const next = work[(i + 1) % work.length];

  return (
    <>
      <Nav />
      <main className="overflow-x-clip mx-auto max-w-6xl px-5 pb-20 pt-36 sm:px-8 sm:pt-32">
        <Link href="/work/" className="text-sm text-white/75 hover:text-white">
          ← All work
        </Link>

        <header className="mt-6">
          <span
            className="inline-block rounded-full border-2 border-ink px-3 py-1 text-sm font-semibold"
            style={{ background: c.card, color: c.cardText }}
          >
            {c.kind}
          </span>
          <p className="mt-6 font-display text-2xl font-extrabold text-lime">{c.brand}</p>
          <h1 className="mt-2 max-w-4xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
            {c.title}
          </h1>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
            {[
              ["Role", c.role],
              ["When", c.period],
              ["Where", c.context],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-semibold uppercase tracking-wider text-white/60">{k}</dt>
                <dd className="mt-1 text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        {c.metrics && (
          <div className="mt-10 flex flex-wrap gap-4">
            {c.metrics.map((m) => (
              <div key={m.label} className={`${box} min-w-[200px] flex-1 bg-lime`}>
                <p className="font-display text-5xl font-extrabold tracking-tight">{m.value}</p>
                <p className="mt-1 font-medium">{m.label}</p>
              </div>
            ))}
          </div>
        )}

        <section className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className={`${box} bg-white`}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink/60">The challenge</h2>
            <p className="mt-3 text-lg leading-relaxed">{c.challenge}</p>
          </div>
          <div className={`${box} bg-white`}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink/60">What I did</h2>
            <ul className="mt-3 space-y-2.5 leading-relaxed">
              {c.did.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-cobalt" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className={box} style={{ background: c.card }}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink/70">The result</h2>
            <p className="mt-3 font-display text-3xl font-extrabold leading-tight">{c.result}</p>
          </div>
        </section>

        <section className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-5xl font-extrabold tracking-tight">The work</h2>
            <p className="text-sm text-white/70">Swipe or use the arrows. Tap a slide to see it full screen.</p>
          </div>
          <Gallery slides={c.slides} />
        </section>

        {c.reels && (
          <section className="mt-16">
            <h2 className="font-display text-5xl font-extrabold tracking-tight">Watch the reels</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.reels.map((r) => (
                <a
                  key={r.id}
                  href={`https://www.instagram.com/reel/${r.id}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-3xl border-[3px] border-ink bg-white p-5 text-ink shadow-[6px_6px_0_#14141A] transition hover:-translate-y-0.5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink" style={{ background: c.card }} aria-hidden="true">
                    ▶
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug">{r.label}</span>
                    <span className="mt-0.5 block text-sm text-ink/70">{r.note} · Instagram ↗</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="mt-10 flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full border-2 border-white/40 px-3 py-1.5 text-sm">
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group mt-16 flex items-center justify-between gap-6 border-t-2 border-white/25 pt-10"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-white/60">Next project</p>
            <p className="mt-2 font-display text-5xl font-extrabold tracking-tight transition group-hover:text-lime sm:text-7xl">
              {next.brand}
            </p>
          </div>
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-[3px] border-ink text-xl text-ink shadow-[4px_4px_0_#14141A]"
            style={{ background: next.card }}
          >
            →
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
