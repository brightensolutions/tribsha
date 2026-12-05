import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import OutcomeBand from "@/components/OutcomeBand";
import { Section, Heading, h2 } from "@/components/Section";
import { pillars } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return pillars.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: pillars.find((x) => x.slug === slug)?.name };
}
export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const i = pillars.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = pillars[i], next = pillars[(i + 1) % pillars.length];
  return (
    <>
      <PageHero kicker={p.verb} image={p.image} title={p.name} sub={`${p.line} ${p.intro}`} />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className={`${h2} text-pd`}>Overview</h2>
            {p.overview.map((t) => <p key={t} className="mt-4 text-base leading-relaxed text-ink/75">{t}</p>)}
          </div>
          <Photo src={p.image} alt={p.name} className="h-80 w-full rounded-2xl shadow-xl md:h-96" />
        </div>
      </Section>

      <Section className="bg-lav/70">
        <Heading title="What we do" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {p.items.map((it) => (
            <div key={it.t} className="rounded-2xl border border-pd/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 h-1 w-10 rounded bg-gold" />
              <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{it.t}</h3><p className="mt-2 text-ink/75">{it.d}</p>
            </div>))}
        </div>
      </Section>

      <Section>
        <Heading title="How we work" sub="A clear sequence, so you always know where we are and what comes next." />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {p.approach.map((s, k) => (
            <li key={s.t} className="border-l-4 border-gold pl-5">
              <p className="text-sm font-bold text-v">{String(k + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{s.t}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{s.d}</p>
            </li>))}
        </ol>
      </Section>

      <Section className="bg-lav/70">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className={`${h2} text-pd`}>Who it is for</h2>
            <ul className="mt-6 grid gap-3">
              {p.fit.map((f) => <li key={f} className="flex gap-3 text-lg text-ink/80"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold" />{f}</li>)}
            </ul>
          </div>
          <div>
            <h2 className={`${h2} text-pd`}>What you gain</h2>
            <ul className="mt-6 grid gap-3">
              {p.outcomes.map((o) => <li key={o} className="rounded-xl bg-white px-5 py-3 font-medium text-pd shadow-sm">{o}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <OutcomeBand text={p.outcome} cta={{ href: "/contact", label: "Join the tribe" }} next={{ href: `/services/${next.slug}`, label: `Next: ${next.name}` }} />
    </>
  );
}
