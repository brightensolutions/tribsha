import type { Metadata } from "next";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { Section, h2, subhead, shell } from "@/components/Section";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { BackgroundBeams } from "@/components/ui/background-beams";
import MarketJourney from "@/components/MarketJourney";
import { PurposeIcon, VisionIcon, MissionIcon } from "@/components/Icons";
import { growthJourney, excellenceJourney, journey, founder } from "@/lib/content";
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
            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-pd/10 border-y border-pd/10 py-5">
              {[["15+", "Years of experience"], ["25+", "Management consultants"], ["250+", "Engagements"]].map(([n, l]) => (
                <div key={l} className="px-4 first:pl-0">
                  <p className="font-display text-4xl font-semibold tracking-tight text-pd">{n}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.18em] text-ink/50">{l}</p>
                </div>))}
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
            <ol className="relative mt-10 grid grid-cols-5">
              <span aria-hidden className="absolute left-[10%] right-[10%] top-[15px] h-px bg-gradient-to-r from-gold via-gold/60 to-gold/20" />
              {journey.map((j, k) => (
                <li key={j} className="relative flex flex-col items-center text-center">
                  <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold tabular-nums ring-4 ring-ink ${k === journey.length - 1 ? "bg-gold text-pd" : "border border-gold/60 bg-ink text-gold"}`}>{String(k + 1).padStart(2, "0")}</span>
                  <span className="mt-4 text-xs font-semibold leading-tight text-white/85 sm:text-sm">{j}</span>
                </li>))}
            </ol>
          </CardSpotlight>

          {/* Values */}
          {[["01", "Selective by design", "A tribe of committed members, chosen for fit and shared purpose."],
            ["02", "Practical and specific", "From the exhibition stall to the farm contract, work is concrete and delivered with discipline."],
            ["03", "Growth that is shared", "Success is measured by the value created for every business and partner involved."]].map(([n, t, d]) => (
            <CardSpotlight key={t} color="rgba(113,53,160,0.12)" className="rounded-[24px] bg-white p-8 ring-1 ring-pd/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-4">
              <span className="font-display text-sm font-semibold tabular-nums tracking-[0.3em] text-gold">{n}</span>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-pd">{t}</h3>
              <p className="mt-3 leading-relaxed text-ink/65">{d}</p>
            </CardSpotlight>))}
        </div>
      </Section>
      <Section className="bg-lav/60">
        <div className="grid gap-6 md:grid-cols-3">
          {([["Purpose", PurposeIcon, "To enable businesses to achieve sustainable growth through collective strength, enterprise development and governance excellence."],
            ["Vision", VisionIcon, "A future shaped by scalable enterprises that create prosperity, opportunity and lasting impact."],
            ["Mission", MissionIcon, "To connect business communities, develop enterprise capabilities and strengthen governance."]] as const).map(([t, Icon, d]) => (
            <CardSpotlight key={t} color="rgba(214,160,68,0.14)" className="rounded-[28px] bg-white p-9 ring-1 ring-pd/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Icon className="h-16 w-16 transition duration-500 group-hover:scale-110" />
              <h3 className="mt-7 font-display text-2xl font-semibold leading-snug text-pd">{t}</h3>
              <div className="mt-3 h-[3px] w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-16" />
              <p className="mt-4 leading-relaxed text-ink/70">{d}</p>
            </CardSpotlight>))}
        </div>
      </Section>

      {founder.name && (
        <section id="founder" className="py-12 md:py-16">
          <div className={shell}>
            <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-7 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
              <BackgroundBeams className="opacity-60" />
              <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-v/40 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-32 right-0 -z-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
              <div className="relative grid items-center gap-10 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] lg:gap-16">
                <div className="relative mx-auto w-56 sm:w-64 md:mx-0 md:w-full">
                  <div aria-hidden className="img-frame absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] border border-gold/60" />
                  {founder.photo ? (
                    <Photo src={img.founder} alt={founder.name} className="relative aspect-[4/5] w-full rounded-[24px] object-top shadow-2xl" />
                  ) : (
                    <div role="img" aria-label={founder.name} className="relative grid aspect-[4/5] w-full place-items-center rounded-[24px] bg-gradient-to-br from-p via-pd to-ink">
                      <span className="grid h-28 w-28 place-items-center rounded-full border border-gold/50 font-display text-5xl font-semibold text-gold">{founder.name.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Our founder</p>
                  <h2 className={`${h2} mt-3 text-white`}>{founder.name}</h2>
                  {founder.role && <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">{founder.role}</p>}
                  {founder.tagline && <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-lav/90 md:text-xl">{founder.tagline}</p>}
                  {founder.bio.map((t) => <p key={t} className="mt-4 max-w-2xl leading-relaxed text-white/65">{t}</p>)}
                  {founder.quote && (
                    <figure className="relative mt-8 max-w-2xl border-t border-white/10 pt-8">
                      <span aria-hidden className="absolute -top-1 left-0 font-display text-7xl leading-none text-gold/80">“</span>
                      <blockquote className="pl-12 text-base italic leading-relaxed text-white/75 md:text-lg">{founder.quote}</blockquote>
                    </figure>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <Section id="business-growth">
        <MarketJourney {...growthJourney} />
      </Section>
      <Section id="business-excellence" className="bg-lav/60">
        <MarketJourney {...excellenceJourney} />
      </Section>
    </>
  );
}
