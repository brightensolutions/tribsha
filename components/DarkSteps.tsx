import type { CSSProperties } from "react";

type Step = { t: string; d: string };

/** Steps on a dark band: numbered gold nodes joined by a line (horizontal on desktop, vertical on phones). */
export default function DarkSteps({ steps }: { steps: Step[] }) {
  return (
    <ol style={{ "--n": steps.length } as CSSProperties} className="relative grid gap-10 md:gap-8 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]">
      <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-gold via-gold/50 to-gold/10 md:hidden" />
      <span aria-hidden className="absolute left-5 right-[12%] top-[19px] hidden h-px bg-gradient-to-r from-gold via-gold/50 to-gold/10 md:block" />
      {steps.map((s, k) => (
        <li key={s.t} className="relative pl-16 md:pl-0">
          <span className={`absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full text-sm font-bold tabular-nums ring-[6px] ring-ink md:relative ${k === steps.length - 1 ? "bg-gold text-pd" : "border border-gold/60 bg-ink text-gold"}`}>{String(k + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-xl font-semibold text-white md:mt-6">{s.t}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.d}</p>
        </li>))}
    </ol>
  );
}
