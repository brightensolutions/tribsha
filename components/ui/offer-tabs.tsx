"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "@/components/Photo";
import type { Group } from "@/lib/content";

const tabName: Record<string, string> = { Offline: "Offline", Online: "Online", Supply: "Supply", Excellence: "Excellence" };
const ease = [0.22, 1, 0.36, 1] as const;

/** Aceternity-style animated tabs: a sliding pill marks the active tab, the panel crossfades. */
export function OfferTabs({ groups, images }: { groups: Group[]; images: Record<string, string> }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const cur = groups[i];
  return (
    <div>
      <div role="tablist" aria-label="What we offer" className="inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 shadow-sm ring-1 ring-pd/10">
        {groups.map((g, k) => (
          <button key={g.label} role="tab" type="button" aria-selected={k === i} onClick={() => setI(k)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:px-7 ${k === i ? "text-white" : "text-pd/60 hover:text-pd"}`}>
            {k === i && <motion.span layoutId="offer-pill" transition={{ duration: reduce ? 0 : 0.45, ease }} className="absolute inset-0 -z-0 rounded-full bg-pd shadow-md" />}
            <span className="relative">{tabName[g.label] ?? g.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-[32px] bg-white shadow-[0_40px_90px_-50px_rgba(22,10,32,0.5)] ring-1 ring-pd/[0.06]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={cur.label} role="tabpanel" initial={{ opacity: 0, y: reduce ? 0 : 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: reduce ? 0 : 0.45, ease }}
            className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[440px]">
              <Photo src={images[cur.label]} alt={cur.title} className="absolute inset-0 h-full w-full" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-6 left-6 flex items-center gap-3">
                <span className="font-display text-5xl font-semibold leading-none text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">{cur.label}</span>
              </div>
            </div>
            <div className="p-8 sm:p-10 lg:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-v">{cur.label} programmes</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-pd sm:text-3xl">{cur.title}</h3>
              <div className="mt-5 h-[3px] w-12 rounded-full bg-gold" />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {cur.items.map((it, k) => (
                  <motion.li key={it} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.08 * k + 0.1 }}
                    className="flex gap-3 rounded-2xl bg-lav/60 p-4 text-sm leading-relaxed text-ink/75">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-pd text-gold">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
                    </span>
                    {it}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
