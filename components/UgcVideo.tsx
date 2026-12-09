"use client";
import { useState } from "react";

// Phone-shaped tile: shows a still until tapped, then plays the video in Google Drive's player.
export default function UgcVideo({ id, brand, label, role, big }: { id: string; brand: string; label: string; role: string; big?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <figure className={big ? "mx-auto w-full max-w-[340px]" : "w-full"}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[3px] border-ink bg-ink shadow-[6px_6px_0_#14141A]">
        {play ? (
          <iframe
            src={`https://drive.google.com/file/d/${id}/preview`}
            title={`${brand}: ${label}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label={`Play ${brand}: ${label}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://drive.google.com/thumbnail?id=${id}&sz=w720`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-ink bg-lime text-2xl text-ink shadow-[4px_4px_0_#14141A] transition group-hover:scale-110">
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block font-display text-2xl font-extrabold tracking-tight">{brand}</span>
        <span className="text-sm text-white/75">{label} · {role}</span>
      </figcaption>
    </figure>
  );
}
