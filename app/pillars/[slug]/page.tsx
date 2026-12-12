import type { Metadata } from "next";
import ArrowButton, { OutlineButton } from "@/components/ArrowButton";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { Section, Heading, h2, subhead } from "@/components/Section";
import { pillars } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return pillars.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: pillars.find((x) => x.slug === slug)?.name };
}
export default async function Pillar({ params }: Props) {
  const { slug } = await params;
  const i = pillars.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = pillars[i], next = pillars[(i + 1) % pillars.length];
  return (
    <>
      <PageHero crumb={p.name} parent={{ label: "Services", href: "/services" }} kicker={p.verb} image={p.image} title={p.name} sub={`${p.line} ${p.intro}`} />
      <Section>
        <Heading title="What we do" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.items.map((it) => (
            <div key={it.t} className="rounded-2xl border border-pd/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 h-1 w-10 rounded bg-gold" />
              <h3 className="font-display text-xl font-bold text-pd">{it.t}</h3><p className="mt-2 text-ink/75">{it.d}</p>
            </div>))}
        </div>
      </Section>
      <Section className="bg-pd text-white">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div><h2 className={h2}>The outcome</h2><p className={`${subhead} text-lav/80`}>{p.outcome}</p></div>
          <div className="flex flex-wrap gap-4">
            <ArrowButton href="/contact" variant="gold">Join the tribe</ArrowButton>
            <OutlineButton href={`/pillars/${next.slug}`} variant="light">Next: {next.name}</OutlineButton>
          </div>
        </div>
      </Section>
    </>
  );
}
