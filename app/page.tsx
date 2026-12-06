import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { asset, education, experience, site, skills, stats, work, type CaseStudy } from "@/lib/data";

const tile = "relative overflow-hidden rounded-3xl";

function ProjectTile({ c, size, className = "" }: { c: CaseStudy; size: "lg" | "md" | "sm"; className?: string }) {
  return (
    <Link
      href={`/work/${c.slug}`}
      className={`${tile} group flex min-h-[260px] flex-col bg-[#1A1A1A] ${className}`}
    >
      <div className="relative min-h-[150px] flex-1 overflow-hidden" style={{ background: c.accent }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(c.cover)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-expo group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em]" style={{ color: "#CB4B24" }}>
            {c.kind}
          </p>
          <h3 className={`mt-1 font-display font-bold leading-tight text-white ${size === "lg" ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
            {c.brand}
          </h3>
          {size !== "sm" && <p className="mt-1 text-sm text-white/65">{c.title}</p>}
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:bg-accent group-hover:text-white">
          ↗
        </span>
      </div>
    </Link>
  );
}

function StatTile({ value, label, className = "" }: { value: string; label: string; className?: string }) {
  return (
    <div className={`${tile} flex min-h-[160px] flex-col justify-between bg-[#1A1A1A] p-5 sm:p-6 ${className}`}>
      <span className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{value}</span>
      <span className="mt-4 text-sm leading-snug text-paper/60">{label}</span>
    </div>
  );
}

export default function Home() {
  const [army, inverness, hanan, spykar, patanwala] = work;

  return (
    <>
      <Nav />
      <main id="work" className="container-x scroll-mt-20 py-6 sm:py-10">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[minmax(190px,auto)]">
          {/* Intro */}
          <section className={`${tile} col-span-2 flex flex-col justify-between bg-paper p-6 text-ink sm:p-8 lg:row-span-2`}>
            <div className="flex items-center gap-2 text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
              </span>
              Open to work · {site.location}
            </div>
            <div className="mt-10">
              <h1 className="display text-[15vw] sm:text-7xl lg:text-[5.5rem]">
                {site.firstName}
                <br />
                {site.lastName}
              </h1>
              <p className="mt-4 font-serif text-xl italic text-ink/80 sm:text-2xl">{site.role}</p>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink/70">{site.tagline}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={`mailto:${site.email}`} className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-accent">
                {site.email}
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-5 py-3 text-sm font-medium hover:border-ink">
                LinkedIn ↗
              </a>
            </div>
          </section>

          {/* Photo */}
          <div className={`${tile} min-h-[220px] bg-bone lg:row-span-2`}>
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={asset(site.photo)} alt={site.name} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-accent">
                <span className="display text-[7rem] text-paper/95">ZS</span>
              </div>
            )}
          </div>

          <StatTile value={stats[0].value} label={stats[0].label} />
          <StatTile value={stats[1].value} label={stats[1].label} />

          {/* Featured + projects */}
          <ProjectTile c={army} size="lg" className="col-span-2 min-h-[460px] lg:row-span-2" />
          <StatTile value={stats[2].value} label={stats[2].label} />
          <StatTile value={stats[3].value} label={stats[3].label} />

          <ProjectTile c={inverness} size="md" className="col-span-2" />
          <ProjectTile c={hanan} size="md" className="col-span-2" />
          <ProjectTile c={spykar} size="sm" className="col-span-2 sm:col-span-1" />
          <ProjectTile c={patanwala} size="sm" className="col-span-2 sm:col-span-1" />

          {/* Skills */}
          <section className={`${tile} col-span-2 bg-[#1A1A1A] p-6 sm:p-8`}>
            <h2 className="eyebrow">What I do</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3 className="text-sm font-medium text-paper">{g.group}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-paper/60">{g.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 pt-20 sm:pt-28">
          <h2 className="display text-5xl sm:text-7xl">Experience</h2>
          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {experience.map((j) => (
              <li key={j.company} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr]">
                <div>
                  <h3 className="font-display text-2xl font-bold">{j.company}</h3>
                  <p className="mt-1 text-paper/80">{j.role}</p>
                  <p className="mt-1 text-sm text-paper/50">
                    {j.period} · {j.location}
                  </p>
                </div>
                <ul className="space-y-2 text-[15px] leading-relaxed text-paper/75">
                  {j.points.length > 0 && j.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {education.map((e) => (
              <div key={e.title} className="rounded-2xl bg-[#1A1A1A] p-5">
                <p className="eyebrow">Education · {e.year}</p>
                <p className="mt-2 font-medium">{e.title}</p>
                <p className="text-sm text-paper/60">{e.place}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
