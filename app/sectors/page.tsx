import type { Metadata } from "next";
import Link from "next/link";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { Section, Heading, btn } from "@/components/Section";
import { sectors } from "@/lib/content";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "Sectors" };

export default function Sectors() {
  return (
    <>
      <PageHero kicker="Sectors" image={img.farm} title="Agriculture, food processing, food and beverage." sub="Our focus is the chain from farm to shelf, where procurement, brand and market reach decide who scales." />
      <Section>
        <div className="grid gap-16">
          {sectors.map((s, i) => (
            <div key={s.name} className="grid items-center gap-10 md:grid-cols-2">
              <Photo src={s.image} alt={s.name} className={`h-80 w-full rounded-2xl shadow-xl ${i % 2 ? "md:order-2" : ""}`} />
              <div><h2 className="font-display text-3xl font-bold text-pd md:text-4xl">{s.name}</h2><p className="mt-4 text-lg text-ink/75">{s.d}</p></div>
            </div>))}
        </div>
      </Section>
      <Section className="bg-lav/70">
        <Heading title="What this looks like in practice" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8"><h3 className="font-display text-2xl font-bold text-pd">Supply side</h3><p className="mt-3 text-ink/75">Raw material and procurement strategy, contract farming linkages and market research that steady quality and cost.</p></div>
          <div className="rounded-2xl bg-white p-8"><h3 className="font-display text-2xl font-bold text-pd">Market side</h3><p className="mt-3 text-ink/75">Exhibition handling, branding, offline marketing and franchise network development that put your product in front of customers.</p></div>
        </div>
        <div className="mt-10 flex gap-4"><Link href="/services" className={`${btn} border border-pd text-pd hover:bg-pd hover:text-white`}>See services</Link><Link href="/contact" className={`${btn} bg-pd text-white hover:bg-p`}>Join the tribe</Link></div>
      </Section>
    </>
  );
}
