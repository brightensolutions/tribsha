import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import DarkSteps from "@/components/DarkSteps";
import { Section, Heading, h2, subhead } from "@/components/Section";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { pillars } from "@/lib/content";
import { pillarImage } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return pillars.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: pillars.find((x) => x.slug === slug)?.name };
}

const Check = () => (
  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pd text-gold">
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
  </span>
);

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const p = pillars.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <>
      <ServiceHero
        trail={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: p.name }]}
        kicker={p.verb} title={p.name} line={p.line} intro={p.intro}
        image={pillarImage[p.slug] ?? p.image} fallback={p.image}
      />

      {/* Overview + who it is for */}
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-v">{p.verb}</p>
            <h2 className={`${h2} mt-3 text-pd`}>Overview</h2>
            <p className={`${subhead} text-ink/75`}>{p.overview[0]}</p>
            {p.overview.slice(1).map((t) => <p key={t} className="mt-5 max-w-2xl leading-relaxed text-ink/60">{t}</p>)}
          </div>
          <CardSpotlight color="rgba(214,160,68,0.14)" className="rounded-[28px] bg-lav/70 p-8 ring-1 ring-pd/5 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-v">Who it is for</p>
            <ul className="mt-6 grid gap-4">
              {p.fit.map((f) => <li key={f} className="flex gap-3 leading-relaxed text-ink/80"><Check />{f}</li>)}
            </ul>
          </CardSpotlight>
        </div>
      </Section>

      {/* What we do */}
      <Section id="what-we-do" className="scroll-mt-24 bg-lav/60">
        <Heading title="What we do" sub={`The work inside ${p.name}, planned as one effort so each part feeds the next.`} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.items.map((it, k) => (
            <CardSpotlight key={it.t} color="rgba(113,53,160,0.12)" className="rounded-[24px] bg-white p-7 ring-1 ring-pd/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="font-display text-sm font-semibold tabular-nums tracking-[0.3em] text-gold">{String(k + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-pd">{it.t}</h3>
              <div className="mt-3 h-[3px] w-8 rounded-full bg-gold transition-all duration-500 group-hover:w-14" />
              <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{it.d}</p>
            </CardSpotlight>))}
        </div>
      </Section>

      {/* How we work */}
      <Section className="relative overflow-hidden bg-ink">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 h-[460px] w-[460px] rounded-full bg-v/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 right-0 h-[380px] w-[380px] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative">
          <Heading light title="How we work" sub="A clear sequence, so you always know where we are and what comes next." />
          <DarkSteps steps={p.approach} />
        </div>
      </Section>

      {/* What you gain */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className={`${h2} text-pd`}>What you gain</h2>
            <p className={`${subhead} text-ink/70`}>{p.outcome}</p>
          </div>
          <ol className="border-t border-pd/15">
            {p.outcomes.map((o, k) => (
              <li key={o} className="group flex items-center gap-6 border-b border-pd/15 py-6">
                <span className="font-display text-3xl font-semibold tabular-nums text-pd/15 transition-colors duration-300 group-hover:text-gold">{String(k + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg font-semibold leading-snug text-pd md:text-xl">{o}</span>
              </li>))}
          </ol>
        </div>
      </Section>
    </>
  );
}
