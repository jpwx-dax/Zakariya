import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { asset, education, experience, site, skills } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "https://zakariya-sayed-portfolio.netlify.app/about/" },
  description: "Zakariya Sayed, marketing manager in Mumbai. Brand, content, digital and the operations behind them.",
};

function Smiley() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full animate-bob" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="#D4FF3A" stroke="#14141A" strokeWidth="8" />
      <ellipse cx="70" cy="80" rx="10" ry="16" fill="#14141A" />
      <ellipse cx="130" cy="80" rx="10" ry="16" fill="#14141A" />
      <path d="M52 112 Q100 168 148 112" fill="#FFFFFF" stroke="#14141A" strokeWidth="8" strokeLinejoin="round" />
      <circle cx="44" cy="112" r="10" fill="#FF8FB8" opacity="0.8" />
      <circle cx="156" cy="112" r="10" fill="#FF8FB8" opacity="0.8" />
    </svg>
  );
}

export default function About() {
  return (
    <>
      <Nav />
      <main>
        {/* Smiley first */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-36 sm:px-8 sm:pt-32 lg:grid-cols-[1.3fr_1fr] lg:pt-40">
          <h1 className="font-display text-[15vw] font-extrabold leading-[0.88] tracking-tight sm:text-8xl lg:text-[7.5rem]">
            Serious work.
            <br />
            <span className="text-lime">Not-so-serious</span> face.
          </h1>
          <div className="mx-auto aspect-square w-60 sm:w-80">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(site.photo)} alt={site.name} className="h-full w-full rounded-full border-[6px] border-ink object-cover" />
            ) : (
              <Smiley />
            )}
          </div>
        </section>

        {/* Story */}
        <section className="border-y-[3px] border-ink bg-white text-ink">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2">
            <p className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              I love small teams, from brief to launch.
            </p>
            <div className="space-y-4 text-lg leading-relaxed text-ink/80">
              <p>
                I&apos;m Zakariya, a marketing manager in Mumbai with six years across brand strategy, content, digital
                marketing and the operations behind them.
              </p>
              <p>
                For over three years I ran the whole marketing function at Army Industries, a 20-year office-chair
                maker: the website, the catalogue, the photography, email and WhatsApp, trade shows, and the Pepperfry
                account. Before that I spent three years at an agency running social and campaigns for brands like
                Patanwala, Inverness and Spykar.
              </p>
              <p>I&apos;m happiest where one person can own the idea, the plan and the result.</p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-6xl font-extrabold tracking-tight sm:text-7xl">Experience</h2>
          <ol className="mt-10 space-y-4">
            {experience.map((j) => (
              <li key={j.company} className="grid gap-4 rounded-3xl border-[3px] border-ink bg-white p-6 text-ink shadow-[6px_6px_0_#14141A] md:grid-cols-[1fr_2fr]">
                <div>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight">{j.company}</h3>
                  <p className="mt-1 font-medium">{j.role}</p>
                  <p className="mt-1 text-sm text-ink/60">
                    {j.period} · {j.location}
                  </p>
                </div>
                <ul className="space-y-2 leading-relaxed text-ink/80">
                  {j.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-cobalt" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills and education */}
        <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-20 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl border-[3px] border-ink bg-lime p-6 text-ink shadow-[6px_6px_0_#14141A]">
            <h2 className="font-display text-3xl font-extrabold">What I do</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3 className="font-semibold">{g.group}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{g.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border-[3px] border-ink bg-white p-6 text-ink shadow-[6px_6px_0_#14141A]">
            <h2 className="font-display text-3xl font-extrabold">Education</h2>
            <ul className="mt-5 space-y-4">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-semibold">{e.title}</p>
                  <p className="text-sm text-ink/65">
                    {e.place} · {e.year}
                  </p>
                </li>
              ))}
            </ul>
            <a
              href={asset(site.cv)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full border-2 border-ink bg-cobalt px-5 py-2.5 font-medium text-white shadow-[3px_3px_0_#14141A]"
            >
              Download CV ↓
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
