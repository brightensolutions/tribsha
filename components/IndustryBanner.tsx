"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { shell } from "./Section";
import { TextGenerateEffect } from "./ui/text-generate-effect";
import type { Media } from "@/lib/industryMedia";

type Props = { name: string; headline: string; sub: string; slides: Media[]; interval?: number };

/** Full-height industry banner: crossfading image carousel with a slow zoom, breadcrumb, animated headline and a scroll cue. */
export default function IndustryBanner({ name, headline, sub, slides, interval = 6500 }: Props) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const n = slides.length;

  useEffect(() => {
    if (reduce || n < 2) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), interval);
    return () => clearTimeout(t);
  }, [i, n, interval, reduce]);

  return (
    <section aria-roledescription="carousel" aria-label={`${name} images`} className="relative isolate flex h-[calc(100svh-120px)] min-h-[560px] flex-col overflow-hidden bg-ink text-white">
      {/* Slides: all stay mounted so the next image is already loaded when it fades in */}
      {slides.map((s, k) => (
        <div key={s.src} aria-hidden={k !== i} className={`absolute inset-0 -z-20 transition-opacity duration-[1600ms] ease-out ${k === i ? "opacity-100" : "opacity-0"}`}>
          <motion.div
            key={k === i ? `on-${i}` : `off-${k}`}
            initial={{ scale: reduce ? 1 : 1.14 }}
            animate={{ scale: k === i && !reduce ? 1 : 1.14 }}
            transition={{ duration: k === i ? interval / 1000 + 1.6 : 0, ease: "linear" }}
            className="h-full w-full"
          >
            <Photo src={s.src} fallback={s.fallback} alt="" eager={k === 0} className="h-full w-full" />
          </motion.div>
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/35 to-ink/85" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_55%,rgba(44,18,61,0.35),transparent)]" />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className={`${shell} pt-6 md:pt-8`}>
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          <li className="flex items-center gap-2"><Link href="/" className="text-white/60 transition hover:text-gold">Home</Link><span aria-hidden className="text-gold">/</span></li>
          <li className="flex items-center gap-2"><Link href="/industries" className="text-white/60 transition hover:text-gold">Industries</Link><span aria-hidden className="text-gold">/</span></li>
          <li><span aria-current="page" className="font-semibold text-white">{name}</span></li>
        </ol>
      </nav>

      {/* Headline */}
      <div className={`${shell} flex flex-1 flex-col items-center justify-center pb-16 text-center`}>
        <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          <TextGenerateEffect words={headline} />
        </h1>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9 }} className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{sub}</motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.1 }} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ArrowButton href="/contact" variant="gold">Talk to us</ArrowButton>
          <a href="#offer" className="inline-flex items-center rounded-full border border-white/40 px-7 py-3 text-base font-semibold transition hover:border-white hover:bg-white hover:text-pd">What we offer</a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a href="#partner" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 transition hover:text-gold">
        <motion.svg animate={reduce ? undefined : { y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="m6 7 6 6 6-6" /><path d="m6 12 6 6 6-6" opacity=".5" /></motion.svg>
      </a>
    </section>
  );
}
