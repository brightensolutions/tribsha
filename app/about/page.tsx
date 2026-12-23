import Image from "next/image";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { Section, Heading, h2, subhead } from "@/components/Section";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import ModusOperandi from "@/components/ModusOperandi";
import { PurposeIcon, VisionIcon, MissionIcon, CompassionIcon, IntegrityIcon, InclusivenessIcon, HumilityIcon } from "@/components/Icons";
import { growthJourney, excellenceJourney, modusOperandi, journey } from "@/lib/content";
import Founder from "@/components/Founder";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHero crumb="About" kicker="About TRIBSHA" image={img.meeting} title="Aspirations deserve a community that helps them grow." sub="Every business begins with an aspiration. The path to scale needs access, capability and discipline, and it is easier when walked together." />
      <Section>
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Intro */}
          <div className="lg:col-span-7 lg:pr-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-v">Who we are</p>
            <h2 className={`${h2} mt-3 text-pd`}>A tribe built for growth</h2>
            <p className={`${subhead} text-ink/70`}>TRIBSHA stands for Tribe for Business Scalability, Honouring Aspirations. We are business owners, professionals and enablers who create value beyond individual effort.</p>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink/65">Growth here is not measured by size alone, but by the strength of relationships, the quality of decisions and the maturity of the enterprise. Members and partners bring markets, expertise and relationships to the table, so every engagement draws on the whole tribe, not a single adviser.</p>
            <div className="mt-8 grid max-w-xl grid-cols-2 divide-x divide-pd/10 border-y border-pd/10 py-5 sm:grid-cols-3">
              {[["15+", "Years of experience"], ["25+", "Subject matter expertise"]].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0">
                  <p className="font-display text-4xl font-semibold tracking-tight text-pd">{n}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.18em] text-ink/50">{l}</p>
                </div>))}
              <div className="col-span-2 mt-5 !border-l-0 border-t border-pd/10 pt-5 sm:col-span-1 sm:mt-0 sm:!border-l sm:border-t-0 sm:px-4 sm:pt-0">
                <p className="inline-block bg-gradient-to-r from-pd via-v to-gold bg-clip-text pr-1 font-display text-3xl font-semibold italic leading-[1.2] tracking-tight text-transparent sm:text-[1.65rem] lg:text-3xl">Exclusive</p>
                <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.18em] text-ink/50">Engagement</p>
              </div>
            </div>
          </div>

          {/* Photo */}
          <div className="relative lg:col-span-5 lg:row-span-2">
            <Photo src={img.aboutWho} fallback={img.building} alt="Modern business district" className="h-80 w-full rounded-[28px] shadow-[0_40px_90px_-40px_rgba(22,10,32,0.6)] lg:h-full lg:min-h-[34rem]" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-v">Our focus</p>
              <p className="mt-2 font-display text-lg font-semibold leading-snug text-pd">Agriculture, food processing and hospitality, through Connect, Grow and Govern.</p>
            </div>
          </div>

          {/* Journey */}
          <CardSpotlight className="rounded-[28px] bg-ink p-8 text-white lg:col-span-7 md:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-v/40 blur-3xl" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">The journey we walk with you</p>
            <ol className="relative mt-8 grid grid-cols-5 sm:mt-10">
              {/* On phones the labels alternate above and below the line so they never collide */}
              <span aria-hidden className="absolute left-[10%] right-[10%] top-1/2 h-px bg-gradient-to-r from-gold via-gold/60 to-gold/20 sm:top-[15px]" />
              {journey.map((j, k) => (
                <li key={j} className="relative flex h-24 flex-col items-center justify-center sm:h-auto sm:justify-start sm:text-center">
                  <span className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums ring-4 ring-ink ${k === journey.length - 1 ? "bg-gold text-pd" : "border border-gold/60 bg-ink text-gold"}`}>{String(k + 1).padStart(2, "0")}</span>
                  <span className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-semibold leading-tight text-white/85 sm:static sm:mt-4 sm:translate-x-0 sm:whitespace-normal md:text-sm ${k % 2 ? "top-0" : "bottom-0"}`}>{j}</span>
                </li>))}
            </ol>
          </CardSpotlight>

        </div>
      </Section>
      <Section className="bg-lav/60">
        <div className="grid gap-6 md:grid-cols-3">
          {([["Purpose", PurposeIcon, "To help businesses grow with purpose: creating prosperity, building trust and delivering value that reaches beyond the enterprise to people, communities and society."],
            ["Vision", VisionIcon, "An India where every aspiration finds direction, where farmers, entrepreneurs and enterprises grow together, and where quality reaches every household."],
            ["Mission", MissionIcon, "To bring businesses, entrepreneurs and industry partners together through Trade Network, Enterprise Development and Governance, so that enterprises grow with integrity and inclusiveness."]] as const).map(([t, Icon, d]) => (
            <CardSpotlight key={t} color="rgba(214,160,68,0.14)" className="rounded-[28px] bg-white p-9 ring-1 ring-pd/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Icon className="h-16 w-16 transition duration-500 group-hover:scale-110" />
              <h3 className="mt-7 font-display text-2xl font-semibold leading-snug text-pd">{t}</h3>
              <div className="mt-3 h-[3px] w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-16" />
              <p className="mt-4 leading-relaxed text-ink/70">{d}</p>
            </CardSpotlight>))}
        </div>
      </Section>

      {/* Core values */}
      <Section id="values">
        <Heading title="Core values" sub="The values that guide how we work with every business, farmer and partner." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {([["Compassion", CompassionIcon, "Growth that respects people, farmers and communities."],
            ["Integrity", IntegrityIcon, "Building trust through honest relationships and responsible conduct."],
            ["Inclusiveness", InclusivenessIcon, "Connecting people, cultures, businesses and opportunities."],
            ["Humility", HumilityIcon, "Remaining grounded in roots while building for the future."]] as const).map(([t, Icon, d]) => (
            <CardSpotlight key={t} color="rgba(214,160,68,0.14)" className="rounded-[28px] bg-lav/60 p-8 ring-1 ring-pd/5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
              <Icon className="h-14 w-14 transition duration-500 group-hover:scale-110" />
              <h3 className="mt-6 font-display text-2xl font-semibold leading-snug text-pd">{t}</h3>
              <div className="mt-3 h-[3px] w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-16" />
              <p className="mt-4 leading-relaxed text-ink/70">{d}</p>
            </CardSpotlight>))}
        </div>
      </Section>

      <Founder />

      <Section id="modus-operandi">
        <ModusOperandi {...modusOperandi} rows={[{ label: "Growth", points: growthJourney.points }, { label: "Excellence", points: excellenceJourney.points }]} />
      </Section>

      {/* GST registration */}
      <Section id="registration" className="bg-lav/60">
        <Heading title="GST registration" sub="TRIBSHA EXIM LLP is registered under the Goods and Services Tax, Government of India." />
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
          <dl className="grid gap-px overflow-hidden bg-pd/10 ring-1 ring-pd/10 sm:grid-cols-2">
            {([["GSTIN", site.gstin], ["Legal name", "TRIBSHA EXIM LLP"], ["Constitution", "Limited Liability Partnership"], ["Type of registration", "Regular"], ["State", "Gujarat"], ["Valid from", "22 December 2026"]] as const).map(([k, v]) => (
              <div key={k} className="bg-white p-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8741C]">{k}</dt>
                <dd className={`mt-2 font-display text-lg font-semibold text-pd ${k === "GSTIN" ? "tracking-wider" : ""}`}>{v}</dd>
              </div>))}
          </dl>
          <a href="/images/gst-certificate.webp" target="_blank" rel="noopener noreferrer" className="group relative mx-auto block w-full max-w-[420px] bg-white p-3 shadow-[0_30px_60px_-30px_rgba(44,18,61,0.5)] ring-1 ring-pd/10 transition duration-300 hover:-translate-y-1">
            <Image src="/images/gst-certificate.webp" alt="GST registration certificate (Form GST REG-06) of TRIBSHA EXIM LLP, GSTIN 24ABBFT3245J1Z8" width={562} height={744} className="h-auto w-full" />
            <span className="mt-3 block text-center text-xs font-semibold uppercase tracking-[0.2em] text-pd/60 transition group-hover:text-pd">View full certificate</span>
          </a>
        </div>
      </Section>
    </>
  );
}
