"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/lib/data";

// Phones: name left, title right, then one full-width row of four equal
// buttons (like the Dropfolio template). Computers: name left, buttons right.
const pill =
  "rounded-full border-2 border-white/80 py-1.5 text-center text-sm font-medium text-white transition hover:border-lime hover:bg-lime hover:text-ink sm:px-3.5";

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const home = path === "/" || path === "";

  const shake = () => {
    if (home) window.dispatchEvent(new Event("drop:shake"));
    else router.push("/");
  };

  const badge = (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-ink">
      <span className="h-1.5 w-1.5 rounded-full bg-ink" />
      Open to work
    </span>
  );

  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${home ? "" : "border-b-[3px] border-ink bg-cobalt"}`}>
      <nav className="px-4 py-4 sm:flex sm:items-center sm:justify-between sm:px-8">
        {/* Phone: name and title on one line */}
        <div className="flex items-center justify-between gap-3 sm:hidden">
          <Link href="/" className="whitespace-nowrap font-display text-base font-extrabold tracking-tight text-white">
            {site.name}
          </Link>
          <span className="whitespace-nowrap text-sm text-white/80">{site.role}</span>
        </div>

        {/* Computer: name block */}
        <Link href="/" className="hidden leading-tight text-white sm:block">
          <span className="block font-display text-lg font-extrabold tracking-tight">{site.name}</span>
          <span className="flex items-center gap-2 text-[13px] text-white/80">
            {site.role}
            {badge}
          </span>
        </Link>

        <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-0 sm:flex sm:items-center">
          <button type="button" onClick={shake} className={pill}>
            Shake
          </button>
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
