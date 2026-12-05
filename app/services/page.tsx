import type { Metadata } from "next";
import ArrowButton, { OutlineButton } from "@/components/ArrowButton";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { Section, Heading, h2 } from "@/components/Section";
import { pillars, journey } from "@/lib/content";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "Services" };

const stages = [
  { t: "Listen", d: "We begin with your aspiration, your market and where the business stands today." },
  { t: "Diagnose", d: "Research and audits turn opinion into evidence, so priorities are clear." },
  { t: "Design", d: "We agree a plan with owners, timelines and measures for every initiative." },
  { t: "Deliver", d: "We work alongside your team, review progress regularly and adjust as results come in." },
];

export default function Services() {
  return (
    <>
      <PageHero kicker="Services" image={img.strategy} title="Connect. Grow. Govern." sub="Three pillars that work together: access to markets and partners, the capability to execute, and the governance to sustain it." />

      <Section>
        <Heading split title="One journey, three pillars" sub={`Every business moves from ${journey[0].toLowerCase()} to ${journey[journey.length - 1].toLowerCase()}. Each pillar covers a stage of that journey, and the work is strongest when they are combined.`} />
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <a key={p.slug} href={`#${p.slug}`} className="group rounded-2xl border border-pd/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-sm font-bold text-v">{String(i + 1).padStart(2, "0")} · {p.verb}</p>
              <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{p.name}</h3>
              <p className="mt-1 italic text-v">{p.line}</p>
              <p className="mt-3 text-base leading-relaxed text-ink/75">{p.intro}</p>
            </a>))}
        </div>
      </Section>

      {pillars.map((p, i) => (
        <Section key={p.slug} className={i % 2 === 0 ? "bg-lav/70" : ""} id={p.slug}>
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Photo src={p.image} alt={p.name} className={`h-96 w-full rounded-2xl shadow-xl lg:sticky lg:top-28 ${i % 2 === 0 ? "" : "lg:order-2"}`} />
            <div>
              <span className="text-sm font-bold text-gold">{p.verb}</span>
              <h2 className={`${h2} mt-1 text-pd`}>{p.name}</h2>
              <p className="mt-1 italic text-v">{p.line}</p>
              <p className="mt-4 text-lg font-medium leading-relaxed text-ink">{p.intro}</p>
              {p.overview.map((t) => <p key={t} className="mt-4 leading-relaxed text-ink/75">{t}</p>)}
              <div className="mt-6 rounded-2xl border-l-4 border-gold bg-white p-5 shadow-sm">
                <p className="text-sm font-bold text-v">The outcome</p>
                <p className="mt-1 font-medium text-pd">{p.outcome}</p>
              </div>
              <ArrowButton href={`/services/${p.slug}`} className="mt-8">See details</ArrowButton>
            </div>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {p.items.map((it) => (
              <div key={it.t} className="rounded-2xl border border-pd/10 bg-white p-6 shadow-sm">
                <div className="mb-3 h-1 w-8 rounded bg-gold" />
                <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{it.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink/75">{it.d}</p>
              </div>))}
          </div>
        </Section>
      ))}

      <Section>
        <Heading title="How an engagement works" sub="The same four stages apply whichever pillar we start with." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((s, k) => (
            <div key={s.t} className="rounded-2xl border-2 border-gold/50 bg-gradient-to-br from-gold/15 via-white to-lav p-6 shadow-sm">
              <p className="text-sm font-bold text-v">{String(k + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{s.t}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/75">{s.d}</p>
            </div>))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <ArrowButton href="/contact">Join the tribe</ArrowButton>
          <OutlineButton href="/products">See products by industry</OutlineButton>
        </div>
      </Section>
    </>
  );
}
