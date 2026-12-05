import Link from "next/link";
import Photo from "./Photo";
import { Section, h2 } from "./Section";
import { ArrowIcon } from "./Icons";
import { img } from "@/lib/images";

const steps = [
  { n: "01", t: "Understand your market and business", d: "We start with your customers and industry: market research, customer insight and an audit of how sales and operations work today.", href: "/products#industries", image: img.strategy },
  { n: "02", t: "Connect you to the right markets", d: "New markets, alliances, exhibitions, franchise networks and online and offline marketing that open doors.", href: "/services/trade-network", image: img.handshake },
  { n: "03", t: "Build the capability to deliver", d: "Strategy, procurement, contract farming, people alignment and process execution that turn reach into results.", href: "/services/enterprise-development", image: img.team },
  { n: "04", t: "Govern it so growth lasts", d: "SOPs, policy, organisation design and strategic initiatives that keep performance consistent.", href: "/services/governance", image: img.audit },
];

export default function ProcessSteps() {
  return (
    <Section className="bg-ink text-white">
      <div className="mb-12 grid items-end gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-p"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg></span>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">How we partner</span>
          </div>
          <h2 className={`${h2} text-white`}>A clear path to scale,<span className="mt-1 block text-gold">in four steps</span></h2>
        </div>
        <p className="text-lg leading-relaxed text-lav/80 lg:pb-1">Every engagement follows the same disciplined route, from understanding your business to governing the growth you achieve.</p>
      </div>
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-6">
        {steps.map((s, i) => (
          <div key={s.n} className={`flex w-[82%] shrink-0 snap-start flex-col-reverse gap-5 md:w-auto md:shrink md:flex-col ${i % 2 ? "lg:flex-col-reverse" : ""}`}>
            <div className="flex flex-1 flex-col md:flex-none lg:h-[19rem]">
              <p className="font-display text-5xl font-bold text-gold md:text-6xl">{s.n}</p>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug md:text-2xl">{s.t}</h3>
              <p className="mt-3 text-base leading-relaxed text-lav/70">{s.d}</p>
              <Link href={s.href} className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-lav transition hover:text-gold">Read more <ArrowIcon className="h-4 w-4" /></Link>
            </div>
            <Photo src={s.image} alt={s.t} className="h-56 w-full rounded-3xl md:h-72 lg:h-[21rem]" />
          </div>))}
      </div>
    </Section>
  );
}
