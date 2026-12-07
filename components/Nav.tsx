"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/data";

const pill =
  "rounded-full border-2 border-white/80 px-2.5 py-1 text-xs font-medium sm:px-3.5 sm:py-1.5 sm:text-sm text-white transition hover:bg-lime hover:border-lime hover:text-ink";

export default function Nav() {
  const path = usePathname();
  const home = path === "/" || path === "";

  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${home ? "" : "border-b-[3px] border-ink bg-cobalt"}`}>
      <nav className="flex items-start justify-between gap-3 px-4 py-4 sm:items-center sm:px-8">
        <Link href="/" className="leading-tight text-white">
          <span className="block font-display text-base font-extrabold tracking-tight sm:text-lg">{site.name}</span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 whitespace-nowrap text-[11px] text-white/80 sm:text-[13px]">
            {site.role}
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-ink" />
              Open to work
            </span>
          </span>
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          {home && (
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("drop:shake"))}
              className={pill}
            >
              Shake
            </button>
          )}
          <Link href="/work/" className={pill}>
            List view
          </Link>
          <Link href="/about/" className={pill}>
            About
          </Link>
          <Link href="/contact/" className={pill}>
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
