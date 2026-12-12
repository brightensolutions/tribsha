import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import IndustryBanner from "@/components/IndustryBanner";
import FeatureSlider from "@/components/FeatureSlider";
import { Section, Heading, h2, subhead } from "@/components/Section";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { Card3D } from "@/components/ui/3d-card";
import { ProgrammeList } from "@/components/ui/programme-list";
import { OfferTabs } from "@/components/ui/offer-tabs";
import { home } from "@/lib/images";
import { industries, products } from "@/lib/content";
import { industryMedia } from "@/lib/industryMedia";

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
  const ind = industries[i];
  const media = industryMedia[ind.slug];
  const [g1, g2, g3] = media.gallery;

  return (
    <>
      <IndustryBanner name={ind.name} headline={ind.headline} sub={`For ${ind.short.charAt(0).toLowerCase()}${ind.short.slice(1)}.`} slides={media.banner} />

      {/* How we partner */}
      <Section id="partner" className="scroll-mt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-v">{ind.name}</p>
            <h2 className={`${h2} mt-3 text-pd`}>How we partner</h2>
            <p className={`${subhead} text-ink/70`}>{ind.overview[0]}</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/60">{ind.overview[1]}</p>
          </div>
          <Card3D className="grid h-[420px] grid-cols-2 grid-rows-2 gap-4 md:h-[480px]">
            <Photo src={g1.src} fallback={g1.fallback} alt={g1.label} className="row-span-2 h-full w-full rounded-[24px] shadow-xl" />
            <Photo src={g2.src} fallback={g2.fallback} alt={g2.label} className="h-full w-full rounded-[24px] shadow-xl" />
            <Photo src={g3.src} fallback={g3.fallback} alt={g3.label} className="h-full w-full rounded-[24px] shadow-xl" />
          </Card3D>
        </div>
      </Section>

      {/* Capability slider, full width */}
      {media.features && <FeatureSlider slides={media.features.slides} />}

      {/* Challenges */}
      <Section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-v/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
        <div className="relative">
          <Heading light title="Challenges we solve" sub={`Where ${ind.name.toLowerCase()} businesses most often ask for support.`} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ind.challenges.map((c, k) => (
              <CardSpotlight key={c.t} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-gold/40">
                <span className="font-display text-sm font-semibold tabular-nums tracking-[0.3em] text-gold">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white">{c.t}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{c.d}</p>
              </CardSpotlight>))}
          </div>
        </div>
      </Section>

      {/* What we offer: offline, online, supply and excellence programmes */}
      <Section id="offer" className="scroll-mt-24 bg-lav/60">
        <Heading title="What we offer" sub="Offline and online presence, supply strategy, and the people and process excellence behind them." />
        <OfferTabs groups={ind.groups} images={{ Offline: home.serviceExhibitions, Online: home.serviceMarketResearch, Supply: home.serviceProcurement, Excellence: home.serviceAudits }} />
      </Section>

      {/* Programmes */}
      <Section>
        <Heading title="Programmes" sub={`Defined offerings with clear deliverables, shaped for ${ind.name.toLowerCase()}.`} />
        <ProgrammeList items={ind.programmes.flatMap((pr) => {
          const p = products.find((x) => x.name === pr.t);
          return p ? [{ title: p.name, tag: p.pillar, d: pr.d, out: p.out, src: p.image, href: "/contact" }] : [];
        })} />
      </Section>

    </>
  );
}
