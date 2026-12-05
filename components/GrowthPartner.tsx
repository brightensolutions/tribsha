import { Fragment } from "react";
import { Section, Heading } from "./Section";
import { CardSpotlight } from "./ui/card-spotlight";

export function Flow({ label, steps, arrows = true, dark, soft }: { label: string; steps: string[]; arrows?: boolean; dark?: boolean; soft?: boolean }) {
  return (
    <div>
      <p className={`mb-2 text-sm font-semibold ${dark ? "text-gold" : "text-v"}`}>{label}</p>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((s, i) => (
          <Fragment key={s}>
            <span className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${dark ? "bg-white/10 text-white" : soft ? "bg-lav text-pd" : "bg-white text-pd shadow-sm"}`}>{s}</span>
            {arrows && i < steps.length - 1 && <span aria-hidden className="font-bold text-gold">→</span>}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function GrowthCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <CardSpotlight className="rounded-3xl bg-pd p-8 text-white md:p-10">
        <h3 className="font-display text-xl font-bold leading-snug md:text-2xl">Business growth</h3>
        <p className="mt-2 text-lav/80">A partner for your sales and your markets.</p>
        <div className="mt-8 grid gap-6">
          <Flow dark label="Reach" steps={["New markets", "Strategy", "Sustainable networking"]} />
          <Flow dark label="Depth" steps={["Market penetration", "Market growth"]} />
          <Flow dark label="Return" steps={["Sales", "Profitability and turnover"]} />
          <Flow dark label="Channels" arrows={false} steps={["Exhibitions and branding", "Franchise network", "Online and offline marketing"]} />
        </div>
      </CardSpotlight>
      <CardSpotlight color="rgba(113,53,160,0.18)" className="rounded-3xl bg-lav p-8 md:p-10">
        <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">Business excellence</h3>
        <p className="mt-2 text-ink/70">People and process, aligned to what the market expects.</p>
        <div className="mt-8 grid gap-6">
          <Flow label="People" steps={["People alignment", "People governance framework"]} />
          <Flow label="Process" steps={["Process execution", "Audits", "Strategic initiatives"]} />
          <Flow label="Alignment" steps={["Internal processes", "Aligned to the market", "Market response"]} />
          <Flow label="Foundations" arrows={false} steps={["SOPs", "Policy", "Structure and organisation design"]} />
        </div>
      </CardSpotlight>
    </div>
  );
}

export default function GrowthPartner() {
  return (
    <Section>
      <Heading split title="Your growth partner, in the market and inside the business." sub="We grow your sales and market reach, and we strengthen the people and processes that serve it. Both sides move together." />
      <GrowthCards />
    </Section>
  );
}
