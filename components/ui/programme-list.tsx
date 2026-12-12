"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "@/components/Photo";
import { ArrowIcon } from "@/components/Icons";

type Item = { title: string; tag: string; d: string; out: string; src: string; href: string };
const ease = [0.22, 1, 0.36, 1] as const;

/** Programmes as an editorial accordion: numbered rows split by hairlines; the open row reveals its details and image. */
export function ProgrammeList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  return (
    <ul className="border-t border-pd/15">
      {items.map((it, k) => {
        const on = open === k;
        return (
          <li key={it.title} className="relative border-b border-pd/15">
            {on && <motion.span layoutId="prog-marker" transition={{ duration: reduce ? 0 : 0.4, ease }} aria-hidden className="absolute -left-px bottom-0 top-0 w-[3px] rounded-full bg-gold" />}
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : k)}
              className="group flex w-full items-center gap-5 py-6 pl-6 pr-2 text-left sm:gap-8">
              <span className={`font-display text-sm font-semibold tabular-nums transition-colors ${on ? "text-gold" : "text-pd/30"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className={`flex-1 font-display text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${on ? "text-pd" : "text-pd/55 group-hover:text-pd/85"}`}>{it.title}</span>
              <span className="hidden rounded-full border border-pd/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-v sm:inline">{it.tag}</span>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${on ? "rotate-45 border-pd bg-pd text-gold" : "border-pd/20 text-pd/50"}`}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.45, ease }} className="overflow-hidden">
                  <div className="grid gap-8 pb-8 pl-6 sm:pl-[4.25rem] md:grid-cols-[1fr_1fr_220px] md:items-start">
                    <p className="text-base leading-relaxed text-ink/70">{it.d}</p>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-v">You receive</p>
                      <p className="mt-2 text-base leading-relaxed text-pd">{it.out}</p>
                      <Link href={it.href} className="group/l mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-p">
                        Discuss this <ArrowIcon className="h-4 w-4 text-gold transition-transform duration-300 group-hover/l:translate-x-1" />
                      </Link>
                    </div>
                    <Photo src={it.src} alt={it.title} className="hidden aspect-[4/3] w-full rounded-2xl md:block" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
