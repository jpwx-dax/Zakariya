"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/data";

const pill =
  "rounded-full border-2 border-white/80 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-lime hover:border-lime hover:text-ink";

export default function Nav() {
  const path = usePathname();
  const home = path === "/" || path === "";

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="leading-tight text-white">
          <span className="block font-display text-lg font-extrabold tracking-tight">{site.name}</span>
          <span className="flex items-center gap-2 text-[13px] text-white/80">
            {site.role}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              Open to work
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-2">
          {home && (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("drop:shake"))}
              className={`${pill} hidden md:block`}
            >
              Shake
            </button>
          )}
          <Link href="/#work" className={`${pill} hidden sm:block`}>
            List view
          </Link>
          <Link href="/about/" className={pill}>
            About
          </Link>
          <Link href="#contact" className={`${pill} hidden sm:block`}>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
