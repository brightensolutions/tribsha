"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "@/components/Photo";
import { cn } from "@/lib/utils";

type Item = { title: string; description: string; link: string; tag: string; tagline: string; image: string; fallback?: string };
export function HoverEffect({ items, className }: { items: Item[]; className?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className={cn("-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:overflow-visible md:px-0 md:pb-0 md:grid md:grid-cols-1 lg:grid-cols-3", className)}>
      {items.map((it, i) => (
        <Link key={it.link} href={it.link} className="group relative flex h-full w-[82%] flex-col shrink-0 snap-start p-2 md:w-auto md:shrink" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)}>
          <AnimatePresence>
            {hovered === i && <motion.span className="absolute inset-0 block rounded-3xl bg-v/20" layoutId="hoverBg" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.15 } }} exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }} />}
          </AnimatePresence>
          <div className="relative z-20 flex flex-1 flex-col overflow-hidden rounded-2xl border border-pd/10 bg-white shadow-md">
            <Photo src={it.image} fallback={it.fallback} alt={it.title} className="aspect-[3/2] h-auto w-full object-contain" />
            <div className="flex flex-1 flex-col p-5 md:p-7">
              <span className="text-sm font-bold text-gold">{it.tag}</span>
              <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl max-md:whitespace-nowrap max-md:text-base">{it.title}</h3>
              <p className="mt-1 text-sm italic text-v max-md:whitespace-nowrap md:text-base">{it.tagline}</p>
              <p className="mt-3 text-base leading-relaxed text-ink/70 md:mt-4">{it.description}</p>
              <span className="mt-auto inline-block pt-4 text-sm font-semibold text-p group-hover:text-gold">Learn more</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
