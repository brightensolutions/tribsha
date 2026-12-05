import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import GroupGrid from "@/components/GroupGrid";
import OutcomeBand from "@/components/OutcomeBand";
import { Section, Heading, h2 } from "@/components/Section";
import { industries, products } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return industries.map((x) => ({ slug: x.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const x = industries.find((i) => i.slug === slug);
  return { title: x ? `${x.name} products` : undefined, description: x?.d };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const i = industries.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const ind = industries[i], next = industries[(i + 1) % industries.length];
  return (
    <>
      <PageHero kicker={`Products: ${ind.name}`} image={ind.image} title={ind.headline} sub={ind.d} />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className={`${h2} text-pd`}>How we partner with {ind.name.toLowerCase()}</h2>
            {ind.overview.map((t) => <p key={t} className="mt-4 text-base leading-relaxed text-ink/75">{t}</p>)}
          </div>
          <Photo src={ind.image} alt={ind.name} className="h-80 w-full rounded-2xl shadow-xl md:h-96" />
        </div>
      </Section>

      <Section className="bg-lav/70">
        <Heading title="Challenges we help solve" sub={`Where ${ind.name.toLowerCase()} businesses most often ask for support.`} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ind.challenges.map((c, k) => (
            <div key={c.t} className="rounded-2xl border border-pd/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold text-v">{String(k + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{c.t}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/75">{c.d}</p>
            </div>))}
        </div>
      </Section>

      <Section>
        <Heading title="What we offer" sub="Offline and online presence, supply strategy, and the people and process excellence behind them." />
        <GroupGrid groups={ind.groups} />
      </Section>

      <Section className="bg-lav/70">
        <Heading title={`Programmes for ${ind.name.toLowerCase()}`} sub="Defined offerings with clear deliverables, shaped for this industry." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ind.programmes.map((pr) => {
            const p = products.find((x) => x.name === pr.t);
            if (!p) return null;
            return (
              <article key={pr.t} className="flex flex-col overflow-hidden rounded-2xl border border-pd/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Photo src={p.image} alt={p.name} className="h-44 w-full" />
                <div className="flex flex-1 flex-col p-7">
                  <span className="text-sm font-bold text-gold">{p.pillar}</span>
                  <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{p.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/75">{pr.d}</p>
                  <p className="mt-auto border-t border-pd/10 pt-4 text-base text-ink/70"><span className="font-semibold text-pd">You receive: </span>{p.out}</p>
                </div>
              </article>);
          })}
        </div>
      </Section>

      <OutcomeBand text={ind.outcome} cta={{ href: "/contact", label: "Discuss your requirement" }} next={{ href: `/products/${next.slug}`, label: `Next: ${next.name}` }} />
    </>
  );
}
