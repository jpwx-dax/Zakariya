"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/data";

type Slide = { src: string; alt: string; tall?: boolean };

export default function Gallery({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const go = (i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const onScroll = () => {
      const kids = Array.from(t.children) as HTMLElement[];
      const left = t.getBoundingClientRect().left + parseFloat(getComputedStyle(t).paddingLeft);
      let best = 0;
      let dist = Infinity;
      kids.forEach((k, i) => {
        const d = Math.abs(k.getBoundingClientRect().left - left);
        if (d < dist) { dist = d; best = i; }
      });
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) best = kids.length - 1;
      setActive(best);
    };
    onScroll();
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => t.removeEventListener("scroll", onScroll);
  }, []);

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + slides.length) % slides.length)),
    [slides.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <div>
      <div
        ref={track}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 sm:scroll-px-10 lg:scroll-px-16 gap-4 overflow-x-auto px-6 pb-4 sm:-mx-10 sm:px-10 lg:-mx-16 lg:px-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <button
            key={s.src}
            data-i={i}
            onClick={() => setOpen(i)}
            className="group relative shrink-0 snap-start overflow-hidden rounded-2xl bg-white/10"
            aria-label={`Open ${s.alt} full screen`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(s.src)}
              alt={s.alt}
              width={1600}
              height={900}
              loading={i < 2 ? "eager" : "lazy"}
              className="h-[52vw] max-h-[560px] w-auto max-w-none object-contain transition duration-500 group-hover:scale-[1.02] sm:h-[42vw]"
            />
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex gap-1.5" aria-hidden="true">
          {slides.map((s, i) => (
            <span
              key={s.src}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-lime" : "w-1.5 bg-white/30"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-2 text-sm tabular-nums text-white/60">
            {active + 1} / {slides.length}
          </span>
          <button
            onClick={() => go(Math.max(0, active - 1))}
            className="h-11 w-11 rounded-full border border-white/15 text-lg hover:bg-white/10"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            onClick={() => go(Math.min(slides.length - 1, active + 1))}
            className="h-11 w-11 rounded-full border border-white/15 text-lg hover:bg-white/10"
            aria-label="Next slide"
          >
            →
          </button>
        </div>
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Slide viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setOpen(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(slides[open].src)}
            alt={slides[open].alt}
            className="max-h-[88vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/10 text-xl hover:bg-white/20"
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/10 text-xl hover:bg-white/20"
            aria-label="Next slide"
          >
            →
          </button>
          <button
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/20"
          >
            Close
          </button>
          <span className="absolute bottom-5 text-sm tabular-nums text-white/60">
            {open + 1} / {slides.length}
          </span>
        </div>
      )}
    </div>
  );
}
