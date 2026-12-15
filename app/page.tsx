import HeroSlider, { type Slide } from "@/components/HeroSlider";
import TribeStatement from "@/components/TribeStatement";
import ProcessSteps from "@/components/ProcessSteps";
import ModusOperandi from "@/components/ModusOperandi";
import ServiceShowcase from "@/components/ServiceShowcase";
import { Section, Heading } from "@/components/Section";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import IndustryCarousel from "@/components/IndustryCarousel";
import { pillars, growthJourney, excellenceJourney, modusOperandi } from "@/lib/content";
import { img, home } from "@/lib/images";

const copy: Record<string, { title: string; sub: string }> = {
  "trade-network": { title: "The right door, opened.", sub: "Relationships, alliances and market access that carry a business beyond its present reach." },
  "enterprise-development": { title: "Ambition needs a backbone.", sub: "Strategy, leadership, people and process, strengthened so your enterprise can execute at a higher level." },
  governance: { title: "Growth that outlasts the moment.", sub: "Accountability, transparency and professional management built into how an enterprise runs." },
};
const slides: Slide[] = [
  { kicker: "TRIBSHA", title: "Where aspirations find their tribe.", sub: "A circle of owners, leaders and enablers who carry ambitious businesses further than any could go alone.", href: "/contact", cta: "Join the tribe", image: img.hero1, fallback: img.hero },
  ...pillars.map((p, k) => ({ kicker: `${p.verb} · ${p.name}`, ...copy[p.slug], href: `/services/${p.slug}`, cta: "Read more", image: [img.hero2, img.hero3, img.hero4][k], fallback: p.image })),
  { kicker: "Industries", title: "From the field to the table.", sub: "Agriculture, food processing and hospitality, scaled together.", href: "/industries", cta: "Read more", image: img.hero5, fallback: img.farm },
];

export default function Home() {
  return (
    <>
      <HeroSlider slides={slides} />

      <Section>
        <Heading title="Three forces. One ecosystem." sub="No business scales in isolation. Each service does a distinct job, and together they turn ambition into progress." />
        <HoverEffect items={pillars.map((p, k) => ({ title: p.name, tag: p.verb, tagline: p.line, description: p.intro, link: `/services/${p.slug}`, image: [home.pillarConnect, home.pillarGrow, home.pillarGovern][k], fallback: p.image }))} />
      </Section>

      <TribeStatement />

      <Section id="modus-operandi">
        <ModusOperandi {...modusOperandi} rows={[{ label: "Growth", points: growthJourney.points }, { label: "Excellence", points: excellenceJourney.points }]} />
      </Section>

      <ProcessSteps />

      <Section className="bg-lav/60">
        <Heading title="Services built for growth" sub="From the stall at an exhibition to the supply contract with a farm, every service is specific and delivered with discipline." />
        <ServiceShowcase />
      </Section>

      <IndustryCarousel />

    </>
  );
}
