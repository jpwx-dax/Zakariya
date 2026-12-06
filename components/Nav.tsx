import Link from "next/link";
import { site } from "@/lib/data";

export default function Nav({ home = true }: { home?: boolean }) {
  const prefix = home ? "" : "/";
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold tracking-tight" aria-label="Home">
          ZS<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-1 text-sm sm:gap-2">
          <Link href={`${prefix}#work`} className="hidden rounded-full px-3 py-2 text-paper/70 hover:text-paper sm:block">
            Work
          </Link>
          <Link href={`${prefix}#experience`} className="hidden rounded-full px-3 py-2 text-paper/70 hover:text-paper sm:block">
            Experience
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full bg-paper px-4 py-2 font-medium text-ink transition hover:bg-accent hover:text-white"
          >
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
}
