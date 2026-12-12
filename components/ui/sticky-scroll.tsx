"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "@/components/Photo";
import ArrowButton from "@/components/ArrowButton";

type Block = { id: string; kicker: string; title: string; line: string; intro: string; tags: string[]; href: string; image: string; fallback?: string };

/** Aceternity sticky scroll reveal: text blocks scroll on the left, the photo on the right stays pinned and changes with them. */
export function StickyScroll({ blocks }: { blocks: Block[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.k)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = blocks[active];
  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        {blocks.map((b, k) => (
          <div key={b.id} id={b.id} data-k={k} ref={(el) => { refs.current[k] = el; }}
            className={`scroll-mt-28 border-l-2 py-10 pl-8 transition-colors duration-500 lg:min-h-[70vh] lg:py-16 ${active === k ? "border-gold" : "border-pd/10"}`}>
            <Photo src={b.image} fallback={b.fallback} alt={b.title} className="mb-8 aspect-[4/3] w-full rounded-[24px] lg:hidden" />
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-v">
              <span className="font-display text-sm tabular-nums text-gold">{String(k + 1).padStart(2, "0")}</span>{b.kicker}
            </p>
            <h3 className={`mt-4 font-display text-3xl font-semibold tracking-tight transition-colors duration-500 md:text-4xl ${active === k ? "text-pd" : "text-pd/40"}`}>{b.title}</h3>
            <p className="mt-2 font-display text-lg italic text-v">{b.line}</p>
            <p className={`mt-5 max-w-lg text-lg leading-relaxed transition-colors duration-500 ${active === k ? "text-ink/75" : "text-ink/40"}`}>{b.intro}</p>
            <ul className="mt-6 flex max-w-lg flex-wrap gap-2">
              {b.tags.map((t) => <li key={t} className="rounded-full border border-pd/15 bg-white px-3.5 py-1.5 text-sm text-pd/80">{t}</li>)}
            </ul>
            <ArrowButton href={b.href} className="mt-8">Explore {b.title}</ArrowButton>
          </div>
        ))}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 h-[min(72vh,620px)] overflow-hidden rounded-[32px] bg-ink shadow-[0_40px_90px_-40px_rgba(22,10,32,0.6)]">
          <AnimatePresence initial={false}>
            <motion.div key={cur.id} initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
              <Photo src={cur.image} fallback={cur.fallback} alt={cur.title} className="h-full w-full" />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{cur.kicker}</p>
              <p className="mt-2 font-display text-2xl font-semibold text-white">{cur.title}</p>
            </div>
            <div className="flex gap-2">
              {blocks.map((b, k) => <Link key={b.id} href={`#${b.id}`} aria-label={b.title} className={`h-2 rounded-full transition-all duration-500 ${active === k ? "w-8 bg-gold" : "w-2 bg-white/40"}`} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
