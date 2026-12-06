import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="mt-20 bg-paper text-ink">
      <div className="container-x py-16 sm:py-24">
        <p className="eyebrow">Contact</p>
        <h2 className="display mt-4 text-5xl sm:text-8xl">Let&apos;s talk.</h2>
        <p className="mt-5 max-w-xl text-ink/70">
          Open to brand, digital marketing and marketing manager roles in Mumbai. The fastest way to reach me is email.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="rounded-full bg-ink px-6 py-3.5 font-medium text-paper hover:bg-accent">
            {site.email}
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-ink/20 px-6 py-3.5 font-medium hover:border-ink">
            LinkedIn ↗
          </a>
        </div>
        <p className="mt-16 text-sm text-ink/50">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
