"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Photo from "./Photo";
import { Section, h2, subhead } from "./Section";
import { ArrowIcon } from "./Icons";
import { Card3D } from "./ui/3d-card";
import { img, home } from "@/lib/images";

const steps = [
  { n: "01", t: "Understand your market and business", d: "We start with your customers and industry: market research, customer insight and an audit of how sales and operations work today.", href: "/industries#industries", image: home.step1, fallback: img.strategy },
  { n: "02", t: "Connect you to the right markets", d: "New markets, alliances, exhibitions, franchise networks and online and offline marketing that open doors.", href: "/services/trade-network", image: home.step2, fallback: img.handshake },
  { n: "03", t: "Build the capability to deliver", d: "Strategy, procurement, contract farming, people alignment and process execution that turn reach into results.", href: "/services/enterprise-development", image: home.step3, fallback: img.team },
  { n: "04", t: "Govern it so growth lasts", d: "SOPs, policy, organisation design and strategic initiatives that keep performance consistent.", href: "/services/governance", image: home.step4, fallback: img.audit },
];

function Step({ s, i, active, setActive, refEl }: { s: (typeof steps)[number]; i: number; active: number; setActive: (n: number) => void; refEl: (el: HTMLElement | null) => void }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) setActive(i); }, [inView, i, setActive]);
  const on = active === i;
  return (
    <article ref={(el) => { ref.current = el; refEl(el); }} data-active={on} className="relative py-8 pl-8 transition-opacity duration-500 lg:flex lg:min-h-[62vh] lg:items-center lg:py-10 lg:pl-14 lg:data-[active=false]:opacity-35">
      <motion.span aria-hidden animate={{ scale: on ? 1.25 : 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className={`absolute left-0 top-11 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2 ${on ? "border-gold bg-gold shadow-[0_0_0_6px_rgba(214,160,68,0.2)]" : "border-white/30 bg-ink"}`} />
      <div>
        <p className="text-5xl font-bold text-gold md:text-6xl">{s.n}</p>
        <h3 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">{s.t}</h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-lav/70">{s.d}</p>
        <Photo src={s.image} fallback={s.fallback} alt={s.t} className="mt-6 h-56 w-full rounded-3xl sm:h-72 lg:hidden" />
        <Link href={s.href} className="group mt-5 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-sm font-semibold text-lav transition hover:border-gold hover:text-gold">
          Read more <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}

export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const col = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: col, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const head = useTransform(fill, (v) => `${v * 100}%`);
  const go = (k: number) => items.current[k]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  const cur = steps[active];

  return (
    <Section className="relative overflow-x-clip bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-20 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-p/30 blur-3xl" />

      <div className="relative mb-10 lg:mb-14">
        <h2 className={`${h2} text-white`}>A clear path to scale</h2>
        <p className={`${subhead} text-lav/80`}>Four steps, from understanding your business to governing the growth you achieve.</p>
      </div>

      <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div ref={col} className="relative">
          <div aria-hidden className="absolute bottom-6 left-0 top-6 w-px bg-white/15" />
          <motion.div aria-hidden style={{ scaleY: fill }} className="absolute bottom-6 left-0 top-6 w-0.5 -translate-x-1/4 origin-top bg-gradient-to-b from-gold via-gold to-gold/20" />
          <div aria-hidden className="absolute bottom-6 left-0 top-6 w-0">
            <motion.span style={{ top: head }} className="absolute -left-[5px] block h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_14px_4px_rgba(214,160,68,0.8)]" />
          </div>
          {steps.map((s, i) => (
            <Step key={s.n} s={s} i={i} active={active} setActive={setActive} refEl={(el) => { items.current[i] = el; }} />
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-28">
            {!reduce && <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 28, ease: "linear" }} className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-dashed border-gold/50" />}
            <Card3D>
              <div className="relative h-[min(66vh,540px)] w-full overflow-hidden rounded-3xl bg-pd shadow-2xl ring-1 ring-white/10">
                <AnimatePresence mode="popLayout">
                  <motion.div key={active} initial={{ opacity: 0, scale: reduce ? 1 : 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                    <Photo src={cur.image} fallback={cur.fallback} alt={cur.t} className="h-full w-full" />
                  </motion.div>
                </AnimatePresence>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Step {cur.n} of 04</p>
                    <p className="mt-1 max-w-xs font-display text-xl font-bold leading-snug">{cur.t}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {steps.map((s, k) => (
                      <button key={s.n} type="button" onClick={() => go(k)} aria-label={`Go to step ${s.n}`} aria-current={k === active} className={`h-2.5 rounded-full transition-all duration-500 ${k === active ? "w-8 bg-gold" : "w-2.5 bg-white/60 hover:bg-white"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </Section>
  );
}
