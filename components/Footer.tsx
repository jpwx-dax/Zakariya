import { asset, site } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-lime text-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.18em]">Contact</p>
        <h2 className="mt-3 font-display text-6xl font-extrabold leading-[0.9] tracking-tight sm:text-8xl">
          Let&apos;s talk.
        </h2>
        <p className="mt-5 max-w-xl text-lg">
          Open to marketing manager, brand and digital marketing roles in Mumbai. I love small teams, from brief to
          launch.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a href={`mailto:${site.email}`} className="rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#14141A] hover:-translate-y-0.5">
            <span className="block text-xs font-semibold uppercase tracking-wider">Email</span>
            <span className="mt-1 block font-medium">{site.email}</span>
          </a>
          <a href={`tel:${site.phoneHref}`} className="rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#14141A] hover:-translate-y-0.5">
            <span className="block text-xs font-semibold uppercase tracking-wider">Phone</span>
            <span className="mt-1 block font-medium">{site.phone}</span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_#14141A] hover:-translate-y-0.5">
            <span className="block text-xs font-semibold uppercase tracking-wider">LinkedIn</span>
            <span className="mt-1 block font-medium">Zakariya Sayed ↗</span>
          </a>
          <a href={asset(site.cv)} target="_blank" rel="noreferrer" className="rounded-2xl border-[3px] border-ink bg-cobalt p-4 text-white shadow-[5px_5px_0_#14141A] hover:-translate-y-0.5">
            <span className="block text-xs font-semibold uppercase tracking-wider">CV</span>
            <span className="mt-1 block font-medium">Download CV ↓</span>
          </a>
        </div>
        <p className="mt-14 text-sm">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
