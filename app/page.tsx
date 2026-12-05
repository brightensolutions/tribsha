import Photo from "@/components/Photo";
import ArrowButton, { OutlineButton } from "@/components/ArrowButton";
import TribeStatement from "@/components/TribeStatement";
import { Flow } from "@/components/GrowthPartner";
import ProcessSteps from "@/components/ProcessSteps";
import FeatureSplit from "@/components/FeatureSplit";
import ServiceShowcase from "@/components/ServiceShowcase";
import { Section, Heading, shell } from "@/components/Section";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { FocusCards } from "@/components/ui/focus-cards";
import { pillars, sectors } from "@/lib/content";
import { img } from "@/lib/images";

export default function Home() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="relative isolate mx-auto overflow-hidden rounded-[1.75rem] border border-pd/20 bg-pd shadow-xl md:rounded-[2.5rem] md:min-h-[720px]">
          <Photo src={img.hero} alt="" className="absolute -z-20 hidden md:block md:inset-0 md:h-full md:w-full md:object-[75%_center]" />
          <div className="absolute inset-0 -z-10 hidden md:block md:bg-gradient-to-r md:from-pd/95 md:from-0% md:via-pd/75 md:via-35% md:to-pd/0 md:to-65%" />
          <div className="relative z-10 px-6 pb-8 pt-8 sm:px-10 md:flex md:min-h-[720px] md:flex-col md:justify-center md:px-16 md:pb-16 md:pt-16">
            <div className="md:max-w-[56%]">
              <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl lg:text-[5.5rem]">
                <TextGenerateEffect words="Together, we scale aspirations." />
              </h1>
              <div className="mt-4 h-1.5 w-16 rounded bg-gold md:mt-8 md:w-24" />
              <p className="mt-4 font-display text-xl font-light leading-[1.2] text-white md:mt-8 md:text-5xl lg:text-6xl">TRIBSHA is your growth partner for sales, people and process.</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-lav/90 md:mt-5 md:text-lg">Across agriculture, food processing and food and beverage.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-10 md:gap-4">
                <ArrowButton href="/contact" variant="light">Join the tribe</ArrowButton>
                <OutlineButton href="/services" variant="light">Discover our three services</OutlineButton>
              </div>
            </div>
          </div>
          <Photo src={img.hero} alt="Business leaders in discussion" className="block aspect-[3/2] w-full object-[50%_30%] md:hidden" />
        </div>
      </section>

      <Section>
        <Heading split title="Three forces. One ecosystem." sub="No business scales in isolation. Each service does a distinct job, and together they turn ambition into sustainable progress." />
        <HoverEffect items={pillars.map((p) => ({ title: p.name, tag: p.verb, tagline: p.line, description: p.intro, link: `/services/${p.slug}`, image: p.image }))} />
      </Section>

      <TribeStatement />

      <Section>
        <FeatureSplit kicker="Sales and markets" title="Business growth," accent="a partner for your sales and your markets."
          lead="We work beside your sales effort to open new markets, build lasting networks and turn reach into turnover."
          body="From market penetration to market growth, we align strategy, exhibitions, branding, franchise networks and online and offline marketing, so sales deliver profitability and not just volume."
          cta={{ href: "/services/trade-network", label: "View more" }} image={img.meeting} alt="Business leaders in discussion">
          <div className="mt-8 grid gap-5">
            <Flow soft label="Reach" steps={["New markets", "Strategy", "Sustainable networking"]} />
            <Flow soft label="Depth" steps={["Market penetration", "Market growth"]} />
            <Flow soft label="Return" steps={["Sales", "Profitability and turnover"]} />
            <Flow soft label="Channels" arrows={false} steps={["Exhibitions and branding", "Franchise network", "Online and offline marketing"]} />
          </div>
        </FeatureSplit>
      </Section>

      <Section className="bg-lav/60">
        <FeatureSplit reverse shape="bg-white" kicker="People and process" title="Business excellence," accent="people and process, aligned to the market."
          lead="We strengthen the people and processes that serve your customers, so the business responds faster and performs consistently."
          body="Through audits, process execution and strategic initiatives we align internal processes to the market, and we build the SOPs, policy and structure that make that performance repeatable."
          cta={{ href: "/services/enterprise-development", label: "View more" }} image={img.team} alt="A team collaborating">
          <div className="mt-8 grid gap-5">
            <Flow label="People" steps={["People alignment", "People governance framework"]} />
            <Flow label="Process" steps={["Process execution", "Audits", "Strategic initiatives"]} />
            <Flow label="Alignment" steps={["Internal processes", "Aligned to the market", "Market response"]} />
            <Flow label="Foundations" arrows={false} steps={["SOPs", "Policy", "Structure and organisation design"]} />
          </div>
        </FeatureSplit>
      </Section>

      <ProcessSteps />

      <Section className="bg-lav/60">
        <Heading split title="Practical work, built around how businesses grow" sub="From the stall at an exhibition to the supply contract with a farm, every service is specific and delivered with discipline." />
        <ServiceShowcase />
      </Section>

      <Section>
        <Heading split title="Built for the food and agri economy" sub="Agriculture, food processing, and food and beverage: see what we do for each, offline and online." />
        <FocusCards cards={sectors.map((s) => ({ title: s.name, src: s.image, d: s.d, href: `/products/${s.slug}` }))} />
      </Section>

    </>
  );
}
