import ArrowButton, { OutlineButton } from "./ArrowButton";
import { Section, h2 } from "./Section";

type Props = { text: string; cta: { href: string; label: string }; next: { href: string; label: string } };

export default function OutcomeBand({ text, cta, next }: Props) {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl border-2 border-gold/60 bg-gradient-to-br from-gold/20 via-white to-lav p-8 pl-10 shadow-sm md:p-12 md:pl-14">
        <div aria-hidden className="absolute inset-y-0 left-0 w-2.5 bg-gold" />
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-v">The outcome</p>
            <h2 className={`${h2} mt-2 max-w-2xl text-pd`}>{text}</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <ArrowButton href={cta.href}>{cta.label}</ArrowButton>
            <OutlineButton href={next.href}>{next.label}</OutlineButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
