"use client";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "./Photo";
import { ArrowIcon } from "./Icons";
import { shell } from "./Section";
import type { Feature } from "@/lib/industryMedia";

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-width capability slider: photo edge to edge, a white story box on the left, arrows on the right. */
export default function FeatureSlider({ slides, interval = 8000 }: { slides: Feature[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  const cur = slides[i];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), interval);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go, interval]);

  return (
    <section aria-roledescription="carousel" aria-label="What we do" className="relative lg:h-[600px]"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}>
      {/* Photos */}
      <div className="relative h-72 overflow-hidden bg-ink sm:h-96 lg:absolute lg:inset-0 lg:h-full">
        {slides.map((s, k) => (
          <div key={s.src} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${k === i ? "opacity-100" : "opacity-0"}`}>
            <motion.div key={k === i ? `on-${i}` : `off-${k}`} initial={{ scale: reduce ? 1 : 1.08 }} animate={{ scale: k === i && !reduce ? 1 : 1.08 }} transition={{ duration: k === i ? interval / 1000 + 1.4 : 0, ease: "linear" }} className="h-full w-full">
              <Photo src={s.src} fallback={s.fallback} alt={k === i ? s.title : ""} className="h-full w-full object-[70%_center]" />
            </motion.div>
          </div>
        ))}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/45 via-ink/10 to-transparent" />

        {/* Arrows, right side */}
        <div className="absolute right-28 top-1/2 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
          <button type="button" aria-label="Previous" onClick={() => go(i - 1)} className="grid h-14 w-14 place-items-center rounded-full border border-white/60 bg-ink/55 text-white transition hover:bg-white hover:text-pd"><ArrowIcon className="h-5 w-5 rotate-180" /></button>
          <button type="button" aria-label="Next" onClick={() => go(i + 1)} className="grid h-14 w-14 place-items-center rounded-full bg-white text-pd shadow-xl transition hover:bg-gold"><ArrowIcon className="h-5 w-5" /></button>
        </div>
      </div>

      {/* Story box */}
      <div className={`${shell} relative z-10 -mt-20 lg:mt-0 lg:flex lg:h-full lg:items-center`}>
        <div className="w-full rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-30px_rgba(22,10,32,0.5)] ring-1 ring-pd/[0.06] sm:p-10 lg:max-w-[540px] lg:p-12">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-pd/45">
            <span>What we do</span>
            <span className="tabular-nums"><span className="text-pd">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}</span>
          </div>
          <div className="mt-8 min-h-[220px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={cur.title} initial={{ opacity: 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: reduce ? 0 : 0.5, ease }}>
                <div className="h-[3px] w-12 rounded-full bg-gold" />
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-pd sm:text-3xl">{cur.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink/65">{cur.d}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-8 flex items-center gap-4">
            <div role="tablist" aria-label="Choose a slide" className="flex flex-1 gap-2">
              {slides.map((s, k) => (
                <button key={s.title} role="tab" type="button" aria-selected={k === i} aria-label={s.title} onClick={() => go(k)} className="group relative h-6 flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-pd/10 group-hover:bg-pd/20">
                    <span className={`absolute inset-0 origin-left bg-pd transition-transform ${k === i ? "scale-x-100" : k < i ? "scale-x-100 opacity-40" : "scale-x-0"}`}
                      style={{ transitionDuration: k === i && !reduce && !paused ? `${interval}ms` : "300ms", transitionTimingFunction: "linear" }} />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex gap-2 lg:hidden">
              <button type="button" aria-label="Previous" onClick={() => go(i - 1)} className="grid h-11 w-11 place-items-center rounded-full border border-pd/20 text-pd"><ArrowIcon className="h-4 w-4 rotate-180" /></button>
              <button type="button" aria-label="Next" onClick={() => go(i + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-pd text-white"><ArrowIcon className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
