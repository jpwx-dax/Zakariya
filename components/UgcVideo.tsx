"use client";
import { useState } from "react";

// Phone-shaped tile: shows a still until tapped, then plays the video in Google Drive's player.
// crop: the part of the source to show, as fractions of its width and height (x, y, w, h).
// The tile is 9:16, so pick w and h to match that shape on the source.
type Crop = { x: number; y: number; w: number; h: number };

export default function UgcVideo({
  id, brand, label, role, big, crop, badge,
}: { id: string; brand: string; label: string; role: string; big?: boolean; crop?: Crop; badge?: string }) {
  const [play, setPlay] = useState(false);
  const fit: React.CSSProperties | undefined = crop && {
    position: "absolute",
    width: `${100 / crop.w}%`,
    height: `${100 / crop.h}%`,
    left: `${(-crop.x / crop.w) * 100}%`,
    top: `${(-crop.y / crop.h) * 100}%`,
    maxWidth: "none",
  };
  return (
    <figure className={big ? "mx-auto w-full max-w-[340px]" : "w-full"}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[3px] border-ink bg-ink shadow-[6px_6px_0_#14141A]">
        {play ? (
          <iframe
            src={`https://drive.google.com/file/d/${id}/preview`}
            title={`${brand}: ${label}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className={crop ? "" : "absolute inset-0 h-full w-full"}
            style={fit}
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play ${brand}: ${label}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://drive.google.com/thumbnail?id=${id}&sz=w720`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className={crop ? "" : "h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"}
              style={fit}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-lime text-2xl text-ink shadow-[4px_4px_0_#14141A] transition group-hover:scale-110">
              ▶
            </span>
          </button>
        )}
        {badge && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full border-2 border-ink bg-lime px-3 py-1 text-sm font-bold text-ink shadow-[3px_3px_0_#14141A]">
            {badge}
          </span>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block font-display text-2xl font-extrabold tracking-tight">{brand}</span>
        <span className="text-sm text-white/75">{label} · {role}</span>
      </figcaption>
    </figure>
  );
}
