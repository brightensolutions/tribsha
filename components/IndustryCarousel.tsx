"use client";
import Link from "next/link";
import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "./Photo";
import { ArrowIcon } from "./Icons";
import { shell } from "./Section";
import { industries, sectors } from "@/lib/content";
import { home } from "@/lib/images";

const homeImage: Record<string, string> = {
  agriculture: home.industryAgriculture,
  "food-processing": home.industryFoodProcessing,
  hospitality: home.industryHospitality,
};

const slides = sectors.map((s) => {
  const ind = industries.find((x) => x.slug === s.slug);
  // Unique home-page photo first; the sector's usual photo (and its fallback) if that file is not added yet.
  return { ...s, headline: ind?.headline ?? "", image: homeImage[s.slug] ?? s.image, fallback: s.fallback ?? s.image };
});

// Where each photo is anchored, so the people stay visible beside the white box (and on narrow phones).
const focus: Record<string, string> = {
  agriculture: "object-[78%_center]",
  "food-processing": "object-[75%_center]",
  hospitality: "object-[75%_center]",
};

const pad = (k: number) => String(k + 1).padStart(2, "0");
const ease = [0.22, 1, 0.36, 1] as const;

/** Full-width industry photo with a floating white content box; navigation reduced to a thin progress line. */
export default function IndustryCarousel({ interval = 9000 }: { interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);
  const cur = slides[i];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Industries"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragEnd={(_, info) => { if (info.offset.x < -60) go(i + 1); else if (info.offset.x > 60) go(i - 1); }}
        className="relative cursor-grab active:cursor-grabbing lg:h-[640px]"
      >
        {/* Full-width photo */}
        <div className="relative h-80 overflow-hidden bg-pd sm:h-[420px] lg:absolute lg:inset-0 lg:h-full">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={cur.slug}
              initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 1.4, ease }}
              className="absolute inset-0"
            >
              <Photo src={cur.image} fallback={cur.fallback} alt={cur.name} className={`h-full w-full ${focus[cur.slug] ?? "object-center"}`} />
            </motion.div>
          </AnimatePresence>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-pd/40 via-pd/10 to-transparent" />
        </div>

        {/* White content box */}
        <div className={`${shell} relative z-10 -mt-24 lg:mt-0 lg:flex lg:h-full lg:items-center`}>
          <div className="w-full rounded-[28px] bg-white p-7 shadow-[0_40px_100px_-30px_rgba(22,10,32,0.45)] ring-1 ring-pd/[0.06] sm:p-10 lg:max-w-[520px] lg:p-12">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.3em] text-pd/45">
              <span>Industries we serve</span>
              <span className="tabular-nums"><span className="text-pd">{pad(i)}</span> / {pad(n - 1)}</span>
            </div>

            <div className="mt-8 min-h-[260px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={cur.slug}
                  initial="hide"
                  animate="show"
                  exit="out"
                  variants={{
                    hide: {},
                    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
                    out: { opacity: 0, transition: { duration: reduce ? 0 : 0.2 } },
                  }}
                >
                  {[
                    <div key="g" className="h-[3px] w-12 rounded-full bg-gold" />,
                    <h3 key="t" className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-pd sm:text-3xl">{cur.name}</h3>,
                    <p key="h" className="mt-5 text-lg font-medium leading-snug text-v sm:text-xl">{cur.headline}</p>,
                    <p key="d" className="mt-4 text-base leading-relaxed text-ink/60">{cur.d}</p>,
                    <Link
                      key="l"
                      href={`/industries/${cur.slug}`}
                      className="group mt-8 inline-flex items-center gap-3 rounded-full bg-pd py-2 pl-6 pr-2 text-sm font-semibold text-white transition hover:bg-p"
                    >
                      Explore {cur.name.toLowerCase()}
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-pd transition duration-300 group-hover:-rotate-45">
                        <ArrowIcon className="h-4 w-4" />
                      </span>
                    </Link>,
                  ].map((el, k) => (
                    <motion.div
                      key={k}
                      variants={{ hide: { opacity: 0, y: reduce ? 0 : 14 }, show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, ease } } }}
                    >
                      {el}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimal navigation: thin progress line */}
            <div role="tablist" aria-label="Choose an industry" className="mt-8 flex gap-2">
              {slides.map((s, k) => (
                <button key={s.slug} role="tab" type="button" aria-selected={k === i} aria-label={s.name} onClick={() => go(k)} className="group relative h-6 flex-1">
                  <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-pd/10 transition-colors group-hover:bg-pd/20">
                    {k < i && <span className="absolute inset-0 bg-pd/40" />}
                    {k === i && (
                      <span
                        key={`${s.slug}-${i}`}
                        onAnimationEnd={() => go(i + 1)}
                        className={`absolute inset-y-0 left-0 bg-pd ${reduce ? "w-full" : "w-0"}`}
                        style={reduce ? undefined : { animation: `tribsha-fill ${interval}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
      <style>{`@keyframes tribsha-fill{from{width:0}to{width:100%}}`}</style>
    </section>
  );
}
