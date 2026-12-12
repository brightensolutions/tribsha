import type { Metadata } from "next";
import ServiceHero from "@/components/ServiceHero";
import DarkSteps from "@/components/DarkSteps";
import { Section, Heading } from "@/components/Section";
import { StickyScroll } from "@/components/ui/sticky-scroll";
import { pillars } from "@/lib/content";
import { home, pillarImage } from "@/lib/images";
export const metadata: Metadata = { title: "Services" };

const stages = [
  { t: "Listen", d: "We begin with your aspiration, your market and where the business stands today." },
  { t: "Diagnose", d: "Research and audits turn opinion into evidence, so priorities are clear." },
  { t: "Design", d: "We agree a plan with owners, timelines and measures for every initiative." },
  { t: "Deliver", d: "We work alongside your team, review progress regularly and adjust as results come in." },
];

export default function Services() {
  return (
    <>
      <ServiceHero
        trail={[{ label: "Home", href: "/" }, { label: "Services" }]}
        kicker="Services"
        title="Connect. Grow. Govern."
        line="Three pillars, one journey."
        intro="Access to markets and partners, the capability to execute, and the governance to sustain it. Each pillar covers a stage of the journey, and the work is strongest when they are combined."
        image={home.pillarGrow}
      />

      <Section id="what-we-do" className="scroll-mt-24">
        <Heading title="Three pillars" sub="Scroll through each pillar to see what it covers, then explore the details." />
        <StickyScroll blocks={pillars.map((p) => ({
          id: p.slug, kicker: p.verb, title: p.name, line: p.line, intro: p.intro,
          tags: p.items.slice(0, 5).map((x) => x.t), href: `/services/${p.slug}`, image: pillarImage[p.slug] ?? p.image, fallback: p.image,
        }))} />
      </Section>

      <Section className="relative overflow-hidden bg-ink">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-v/30 blur-3xl" />
        <div className="relative">
          <Heading light title="How an engagement works" sub="The same four stages apply whichever pillar we start with." />
          <DarkSteps steps={stages} />
        </div>
      </Section>
    </>
  );
}
