"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "./Photo";
import LogoArrow from "./LogoArrow";
import { shell } from "./Section";
import { BackgroundBeams } from "./ui/background-beams";
import { founder } from "@/lib/content";
import { img } from "@/lib/images";

/** Founder introduction with a "Read more" button that unfolds his full story. */
export default function Founder() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const top = useRef<HTMLElement>(null);
  const toggle = () => {
    if (open) top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setOpen(!open);
  };
  if (!founder.name) return null;

  return (
    <section ref={top} id="founder" className="scroll-mt-24 py-12 md:py-16">
      <div className={shell}>
        {/* Introduction */}
        <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
          <BackgroundBeams className="opacity-60" />
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-v/40 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr] lg:gap-16">
            <div className="relative mx-auto w-52 sm:w-60 md:mx-0 md:w-full">
              <div aria-hidden className="img-frame absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] border border-gold/60" />
              {founder.photo ? (
                <Photo src={img.founder} alt={founder.name} className="relative aspect-[4/5] w-full rounded-[24px] object-top shadow-2xl" />
              ) : (
                <div role="img" aria-label={founder.name} className="relative grid aspect-[4/5] w-full place-items-center rounded-[24px] bg-gradient-to-br from-p via-pd to-ink">
                  <span className="grid h-28 w-28 place-items-center rounded-full border border-gold/50 font-display text-5xl font-semibold text-gold">{founder.name.charAt(0)}</span>
                </div>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Our founder</p>
              <blockquote className="mt-6 font-display text-2xl font-semibold leading-snug text-white md:text-3xl lg:text-[2.1rem]">
                <span aria-hidden className="text-gold">“</span>{founder.statement}<span aria-hidden className="text-gold">”</span>
              </blockquote>
              <div className="mt-8 h-px w-full max-w-xl bg-white/15" />
              <h2 className="mt-7 font-display text-2xl font-bold tracking-tight text-white md:text-3xl">{founder.name}</h2>
              <p className="mt-3"><span className="inline-flex items-center gap-2 border border-gold/50 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /><path d="M22 9v6" /></svg>
                {founder.credential}
              </span></p>
              <button type="button" onClick={toggle} aria-expanded={open} aria-controls="founder-story"
                className="group mt-8 inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-sm font-semibold uppercase tracking-[0.2em] text-gold transition hover:border-white hover:text-white">
                {open ? "Read less" : "Read more"}
                <svg viewBox="0 0 24 24" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : "group-hover:translate-y-0.5"}`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Full story, unfolds on "Read more" */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id="founder-story" key="story" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              <div className="mx-auto mt-14 max-w-4xl">
                <h3 className="font-display text-3xl font-bold tracking-tight text-pd md:text-[2.5rem] md:leading-tight">His story</h3>
                <p className="mt-4 text-lg leading-relaxed text-ink/70">{founder.intro}</p>

                <ol className="mt-12">
                  {founder.story.map((c) => (
                    <li key={c.title} className="grid grid-cols-[2.5rem_1fr] gap-x-6">
                      <div className="flex flex-col items-center">
                        <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-gold bg-white" />
                        <span className="w-px flex-1 bg-gold/40" />
                        <LogoArrow dir="down" className="my-2 h-10 w-auto" />
                      </div>
                      <div className="pb-10">
                        <h4 className="font-display text-xl font-semibold text-pd md:text-2xl">{c.title}</h4>
                        <p className="mt-3 leading-relaxed text-ink/70">{c.text}</p>
                      </div>
                    </li>))}
                  <li className="grid grid-cols-[2.5rem_1fr] gap-x-6">
                    <div className="flex flex-col items-center">
                      <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-gold ring-4 ring-gold/20" />
                    </div>
                    <div>
                      <h4 className="font-display text-xl font-semibold text-pd md:text-2xl">The birth of TRIBSHA</h4>
                      <p className="mt-3 leading-relaxed text-ink/70">{founder.birth}</p>
                      <div className="mt-6 grid gap-4 md:grid-cols-3">
                        {founder.pillars.map((p) => (
                          <div key={p.title} className="border-t-2 border-gold bg-lav/60 p-5">
                            <h5 className="font-display text-base font-semibold text-pd">{p.title}</h5>
                            <p className="mt-2 text-sm leading-relaxed text-ink/65">{p.text}</p>
                          </div>))}
                      </div>
                    </div>
                  </li>
                </ol>
              </div>

              <figure className="mx-auto mt-16 max-w-4xl text-center">
                <span aria-hidden className="font-display text-7xl leading-none text-gold">“</span>
                <blockquote className="-mt-4 font-display text-2xl font-semibold italic leading-snug text-pd md:text-3xl">{founder.conviction}</blockquote>
                <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-v">{founder.name}</figcaption>
                <p className="mx-auto mt-8 max-w-2xl leading-relaxed text-ink/65">{founder.commitment}</p>
              </figure>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
