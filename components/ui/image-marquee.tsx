"use client";
import Photo from "@/components/Photo";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/lib/industryMedia";

/** Aceternity-style infinite moving cards, with images: an endless, slow strip that pauses on hover. */
export function ImageMarquee({ items, className }: { items: GalleryItem[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]", className)}>
      <ul className="flex w-max animate-scroll gap-5 py-3 [animation-duration:55s] hover:[animation-play-state:paused]">
        {row.map((it, k) => (
          <li key={k} aria-hidden={k >= items.length} className="group relative aspect-[4/5] w-56 shrink-0 overflow-hidden rounded-[24px] bg-ink shadow-[0_24px_50px_-28px_rgba(22,10,32,0.55)] sm:w-64">
            <Photo src={it.src} fallback={it.fallback} alt={k < items.length ? it.label : ""} className="h-full w-full transition duration-700 group-hover:scale-110" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="mb-3 h-[2px] w-8 rounded-full bg-gold transition-all duration-500 group-hover:w-14" />
              <p className="font-display text-lg font-semibold leading-snug text-white">{it.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
