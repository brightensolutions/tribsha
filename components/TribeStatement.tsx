"use client";
import { motion } from "framer-motion";
import { shell } from "./Section";
import { BackgroundBeams } from "./ui/background-beams";

const rise = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.8 } };

export default function TribeStatement() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <BackgroundBeams />
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-v/30 blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-v/20 blur-[120px]" />
      <div className={`${shell} relative py-14 text-center md:py-20`}>
        <motion.div {...rise} className="flex flex-wrap justify-center gap-3 text-sm font-semibold">
          <span className="rounded-full border border-gold/60 px-4 py-1.5 text-gold">Selective by design</span>
          <span className="rounded-full border border-white/20 px-4 py-1.5 text-lav/80">Limited membership</span>
        </motion.div>

        <motion.h2 {...rise} className="mt-4 bg-gradient-to-r from-white via-lav to-gold bg-clip-text font-display text-[26vw] font-black leading-[0.85] tracking-tighter text-transparent sm:text-[20vw] lg:text-[15rem]">TRIBE</motion.h2>

        <motion.p {...rise} className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-2 font-display text-[clamp(1.15rem,2.55vw,2.35rem)] font-extrabold leading-none">
          <span className="text-[0.7em] font-medium italic text-gold">for</span>
          <span>BUSINESS</span>
          <span className="relative isolate inline-block px-3 text-pd">
            <motion.span aria-hidden className="absolute inset-0 -z-10 origin-left bg-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3 }} />
            SCALABILITY
          </span>
          <span>HONOURING</span>
          <span className="inline-flex items-center gap-2 text-gold">ASPIRATIONS
            <svg aria-hidden className="h-[0.7em] w-[0.7em]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          </span>
        </motion.p>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-lav/80">A selected circle of enterprises, and a growth partner that moves the market and the business forward as one.</p>
      </div>
    </section>
  );
}
