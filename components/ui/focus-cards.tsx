"use client";
import { useState } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import { cn } from "@/lib/utils";

type Card = { title: string; src: string; d: string; href: string };
export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-6">
      {cards.map((c, i) => (
        <Link key={c.title} href={c.href} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}
          className={cn("flex w-[82%] flex-col shrink-0 snap-start overflow-hidden rounded-2xl md:w-auto md:shrink border border-pd/10 bg-white shadow-sm transition duration-300 ease-out hover:shadow-xl", hovered !== null && hovered !== i && "scale-[0.98] blur-[3px]")}>
          <Photo src={c.src} alt={c.title} className="h-56 w-full md:h-72" />
          <div className="flex flex-1 flex-col p-5 md:p-7">
            <div className="mb-2 h-1 w-10 rounded bg-gold md:mb-3" />
            <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl max-md:text-base">{c.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-ink/70">{c.d}</p>
          </div>
        </Link>))}
    </div>
  );
}
