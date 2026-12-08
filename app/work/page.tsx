import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { site, stats, work } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "https://jpwx-dax.github.io/Zakariya/work/" },
  description: "Case studies: Army Industries and Pepperfry, Inverness, Patanwala, Spykar and Hanan Jafry.",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 sm:pt-24">
        <section className="mx-auto max-w-6xl px-5 pb-10 pt-6 sm:px-8">
          <h1 className="font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">Work</h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">{site.tagline}</p>
        </section>

        <section className="border-y-[3px] border-ink bg-lime text-ink">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-5 py-8 sm:px-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</p>
                <p className="mt-1 text-sm font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <ol className="border-t-2 border-white/25">
            {work.map((c, i) => (
              <li key={c.slug} className="border-b-2 border-white/25">
                <Link
                  href={`/work/${c.slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 sm:grid-cols-[3rem_1.1fr_1.4fr_auto]"
                >
                  <span className="text-sm text-white/60">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-display text-3xl font-extrabold tracking-tight transition group-hover:text-lime sm:text-4xl">
                      {c.brand}
                    </span>
                    <span className="mt-1 block text-sm text-white/70 sm:hidden">{c.title}</span>
                  </span>
                  <span className="hidden text-white/80 sm:block">
                    {c.title}
                    <span className="mt-1 block text-sm text-white/55">{c.kind}</span>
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
