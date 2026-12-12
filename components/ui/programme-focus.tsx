"use client";
import { useState } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import { ArrowIcon } from "@/components/Icons";
import { cn } from "@/lib/utils";

type Card = { title: string; tag: string; d: string; out: string; src: string; href: string };

/** Aceternity focus cards: hovering one card softly blurs and shrinks the rest. */
export function ProgrammeFocus({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, k) => (
        <Link key={c.title} href={c.href} onMouseEnter={() => setHovered(k)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(k)} onBlur={() => setHovered(null)}
          className={cn("group relative flex flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-pd/10 transition duration-500 ease-out hover:shadow-[0_30px_60px_-30px_rgba(22,10,32,0.45)]", hovered !== null && hovered !== k && "scale-[0.98] opacity-70 blur-[2px]")}>
          <div className="relative h-52 overflow-hidden">
            <Photo src={c.src} alt={c.title} className="h-full w-full transition duration-700 group-hover:scale-105" />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />{c.tag}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="font-display text-xl font-semibold leading-snug text-pd">{c.title}</h3>
            <p className="mt-3 leading-relaxed text-ink/65">{c.d}</p>
            <p className="mt-5 border-t border-pd/10 pt-4 text-sm leading-relaxed text-ink/60"><span className="font-semibold text-pd">You receive: </span>{c.out}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-p">
              Discuss this <ArrowIcon className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
