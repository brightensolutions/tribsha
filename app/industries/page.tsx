import type { Metadata } from "next";
import Link from "next/link";
import ArrowButton from "@/components/ArrowButton";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { ArrowIcon } from "@/components/Icons";
import { Section, Heading } from "@/components/Section";
import { products, industries } from "@/lib/content";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "Industries" };

export default function Industries() {
  return (
    <>
      <PageHero crumb="Industries" kicker="Industries" image={img.exhibition} title="What we do for agriculture, food processing and hospitality." sub="Offline and online market growth, raw material and sourcing strategy, and the people and process excellence behind them." />
      <Section id="industries">
        <Heading title="By industry" sub="Choose your industry to see how we partner with you on growth, supply and the business itself." />
        <div className="grid gap-6 lg:grid-cols-3">
          {industries.map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-pd/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <Photo src={x.image} alt={x.name} className="h-56 w-full" />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{x.name}</h3>
                <p className="mt-3 leading-relaxed text-ink/75">{x.d}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{x.groups.map((g) => <li key={g.label} className="rounded-lg bg-lav px-3 py-1 text-xs font-semibold text-pd">{g.label}</li>)}</ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-p">Explore {x.name.toLowerCase()}<ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>))}
        </div>
      </Section>
      <Section className="bg-lav/70">
        <Heading title="Ready-to-run programmes" sub="Defined offerings with clear deliverables, so you know what you get and when." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.name} className="group flex flex-col overflow-hidden rounded-2xl border border-pd/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <Photo src={p.image} alt={p.name} className="h-44 w-full" />
              <div className="flex flex-1 flex-col p-7">
                <span className="text-sm font-bold text-gold">{p.pillar}</span>
                <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{p.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/75">{p.d}</p>
                <p className="mt-auto border-t border-pd/10 pt-4 text-base text-ink/70"><span className="font-semibold text-pd">You receive: </span>{p.out}</p>
              </div>
            </article>))}
        </div>
        <div className="mt-12 flex justify-center"><ArrowButton href="/contact">Discuss your requirement</ArrowButton></div>
      </Section>
    </>
  );
}
