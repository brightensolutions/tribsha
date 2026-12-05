import type { Metadata } from "next";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import { Section, h2 } from "@/components/Section";
import FeatureSplit from "@/components/FeatureSplit";
import DetailList from "@/components/DetailList";
import { growthDetail, excellenceDetail, journey } from "@/lib/content";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHero kicker="About TRIBSHA" image={img.meeting} title="Aspirations deserve a community that helps them grow." sub="Every business begins with an aspiration. The path to scale needs access, capability and discipline, and it is easier when walked together." />
      <Section>
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          <div>
            <h2 className={`${h2} text-pd`}>Who we are</h2>
            <p className="mt-4 text-lg font-medium leading-relaxed text-ink">TRIBSHA stands for Tribe for Business Scalability, Honouring Aspirations. We are business owners, professionals and enablers who create value beyond individual effort.</p>
            <p className="mt-4 leading-relaxed text-ink/80">Growth here is not measured by size alone. It is measured by the strength of relationships, the quality of decisions and the maturity of the enterprise.</p>
            <p className="mt-4 leading-relaxed text-ink/80">We work as a selective tribe rather than a conventional consultancy. Members and partners bring markets, expertise and relationships to the table, so every engagement draws on the strength of the whole tribe and not on a single adviser.</p>
            <p className="mt-4 leading-relaxed text-ink/80">Our focus is the food and agri economy: agriculture, food processing, and food and beverage. Across them we work through three pillars: Trade Network to connect, Enterprise Development to grow, and Governance to make growth last.</p>
            <div className="mt-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-v">The journey we walk with you</p>
              <ol className="mt-3 flex flex-wrap items-center gap-2">
                {journey.map((j, k) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="rounded-lg bg-lav px-3 py-1.5 text-sm font-semibold text-pd">{j}</span>
                    {k < journey.length - 1 && <span aria-hidden className="text-gold">→</span>}
                  </li>))}
              </ol>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[["Selective by design", "A tribe of committed members, chosen for fit and shared purpose."],
                ["Practical and specific", "From the exhibition stall to the farm contract, work is concrete and delivered with discipline."],
                ["Growth that is shared", "Success is measured by the value created for every business and partner involved."]].map(([t, d]) => (
                <div key={t} className="border-l-4 border-gold pl-4"><h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{t}</h3><p className="mt-1 text-base leading-relaxed text-ink/75">{d}</p></div>))}
            </div>
          </div>
          <Photo src={img.building} alt="Modern business district" className="h-80 w-full rounded-2xl shadow-xl lg:h-full lg:min-h-[28rem]" />
        </div>
      </Section>
      <Section className="bg-lav/70">
        <div className="grid gap-6 md:grid-cols-3">
          {[["Purpose", "To enable businesses to achieve sustainable growth through collective strength, enterprise development and governance excellence."],
            ["Vision", "A future shaped by scalable enterprises that create prosperity, opportunity and lasting impact."],
            ["Mission", "To connect business communities, develop enterprise capabilities and strengthen governance."]].map(([t, d]) => (
            <div key={t} className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-sm"><h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{t}</h3><p className="mt-3 text-ink/75">{d}</p></div>))}
        </div>
      </Section>
      <Section id="business-growth">
        <FeatureSplit kicker="Sales and markets" title="Business growth," accent="a partner for your sales and your markets."
          lead="Growth starts in the market. We work beside your sales effort to open new markets, build lasting networks and turn reach into turnover."
          body="Here is how business growth works with TRIBSHA, from the first new market to the profit it creates."
          cta={{ href: "/services/trade-network", label: "Explore Trade Network" }} image={img.handshake} alt="Business partners shaking hands">
          <DetailList items={growthDetail} />
        </FeatureSplit>
      </Section>
      <Section id="business-excellence" className="bg-lav/60">
        <FeatureSplit reverse shape="bg-white" kicker="People and process" title="Business excellence," accent="people and process, aligned to the market."
          lead="A growing business needs people and processes that can carry the growth. We strengthen the inside of the enterprise so it serves the market well."
          body="Here is how business excellence works with TRIBSHA, from aligning people to building the foundations that make performance repeatable."
          cta={{ href: "/services/enterprise-development", label: "Explore Enterprise Development" }} image={img.team} alt="A team collaborating in an office">
          <DetailList onLav items={excellenceDetail} />
        </FeatureSplit>
      </Section>
    </>
  );
}
