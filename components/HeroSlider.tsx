"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import { ArrowIcon } from "./Icons";
import NetworkCanvas from "./NetworkCanvas";
import { shell } from "./Section";

export type Slide = { kicker: string; title: string; sub: string; href: string; cta: string; image: string; fallback?: string };

export default function HeroSlider({ slides, interval = 9000 }: { slides: Slide[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), interval);
    return () => clearTimeout(t);
  }, [i, paused, n, interval]);

  const dots = (tab: boolean) => (
    <div className="flex items-center gap-3">
      {slides.map((s, k) => (
        <button key={s.title} type="button" tabIndex={tab ? 0 : -1} aria-label={`Go to slide ${k + 1}`} aria-current={k === i} onClick={() => go(k)} className={`h-3 rounded-full transition-all duration-500 ${k === i ? "w-9 bg-gold" : "w-3 bg-white/70 hover:bg-white"}`} />
      ))}
    </div>
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate h-[620px] w-full overflow-hidden bg-neutral-900 md:h-[calc(100svh-7.5rem)] md:max-h-[780px] md:min-h-[600px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const d = e.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
      }}
    >
      <div className="absolute inset-0">
        {slides.map((s, k) => {
          const on = k === i;
          return (
            <div key={s.title} aria-hidden className={`absolute inset-0 transition-opacity duration-[1800ms] motion-reduce:transition-none ${on ? "opacity-100" : "opacity-0"}`}>
              <Photo src={s.image} fallback={s.fallback} eager={k === 0} alt="" className={`absolute inset-0 h-full w-full object-[65%_30%] transition-transform duration-[11000ms] ease-out motion-reduce:transition-none md:object-center ${on ? "scale-100" : "scale-110"}`} />
              <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/5 md:bg-gradient-to-r md:from-black/55 md:via-black/25 md:to-transparent" />
            </div>
          );
        })}
      </div>
      <NetworkCanvas className="pointer-events-none absolute inset-y-0 left-0 h-full w-[60%] [mask-image:linear-gradient(to_right,black_60%,transparent)] md:w-[46%]" />
      {slides.map((s, k) => {
        const on = k === i;
        const Tag = k === 0 ? "h1" : "h2";
        return (
          <div key={s.title} aria-roledescription="slide" aria-label={`${k + 1} of ${n}`} aria-hidden={!on} className={`absolute inset-0 z-20 transition-opacity duration-[1800ms] motion-reduce:transition-none ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className={`${shell} flex h-full items-start pt-10 md:items-center md:pt-0`}>
              <div className={`max-w-3xl transition duration-[1500ms] delay-500 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold md:text-sm">{s.kicker}</p>
                <Tag className="mt-3 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white [text-shadow:0_2px_24px_rgba(20,8,32,0.55)] md:mt-4 md:text-6xl md:leading-[1.1] lg:text-[4.25rem]">{s.title}</Tag>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 md:mt-6 md:text-xl">{s.sub}</p>
                <Link href={s.href} tabIndex={on ? 0 : -1} className="group mt-7 inline-flex items-center gap-4 border-b border-white pb-2 text-base font-medium text-white transition hover:border-gold hover:text-gold md:mt-10">
                  {s.cta}<ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" />
                </Link>
                <div aria-hidden={!on} className="mt-8 md:hidden">{dots(on)}</div>
              </div>
            </div>
          </div>
        );
      })}
      <div className="absolute inset-x-0 bottom-8 z-30 hidden md:block">
        <div className={`${shell} flex items-center justify-between`}>
          {dots(true)}
          <p aria-hidden className="font-serif text-lg tracking-wider text-white/70"><span className="text-gold">0{i + 1}</span> / 0{n}</p>
        </div>
      </div>
    </section>
  );
}
