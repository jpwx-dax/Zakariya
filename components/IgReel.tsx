// Instagram reel in a 9:16 tile. Instagram's own preview is cropped to its picture;
// tapping it opens the reel on Instagram.
export default function IgReel({ id, brand, label, role, badge }: { id: string; brand: string; label: string; role: string; badge?: string }) {
  return (
    <figure className="w-full max-w-[320px]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[3px] border-ink bg-ink shadow-[6px_6px_0_#14141A]">
        <iframe
          src={`https://www.instagram.com/reel/${id}/embed/`}
          title={`${brand}: ${label}`}
          loading="lazy"
          scrolling="no"
          className="absolute"
          style={{ width: "142.2%", left: "-21.1%", top: "-54px", height: "calc(100% + 400px)", border: 0, maxWidth: "none" }}
        />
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
