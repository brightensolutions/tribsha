"use client";
import { useRef, useState } from "react";
import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { ArrowIcon } from "./Icons";
import { img } from "@/lib/images";

const items = [
  { t: "Exhibitions and brand presence", tag: "Connect", href: "/services/trade-network", image: img.exhibition, d: "Exhibition handling, branding and offline and online marketing that put your product in front of buyers." },
  { t: "Franchise network development", tag: "Connect", href: "/services/trade-network", image: img.handshake, d: "Franchise and channel networks that grow without losing consistency." },
  { t: "Raw material and procurement", tag: "Grow", href: "/services/enterprise-development", image: img.produce, d: "Sourcing strategy that protects quality, cost and supply continuity." },
  { t: "Contract farming", tag: "Grow", href: "/services/enterprise-development", image: img.farm, d: "Farm-to-enterprise partnerships that stabilise supply and raise quality at the source." },
  { t: "Market research", tag: "Grow", href: "/services/enterprise-development", image: img.strategy, d: "Evidence on customers, demand and competition to steer strategy." },
  { t: "Audits and strategic initiatives", tag: "Govern", href: "/services/governance", image: img.audit, d: "Audits of customer-related, sales and operating processes, turned into owned initiatives." },
  { t: "SOPs and organisation design", tag: "Govern", href: "/services/governance", image: img.building, d: "Documented procedures, policy and structure that scale with the business." },
  { t: "People alignment and governance", tag: "Govern", href: "/services/governance", image: img.team, d: "Accountable teams and leaders aligned to the plan, with a clear people governance framework." },
];

export default function ServiceShowcase() {
  const [i, setI] = useState(0);
  const cur = items[i];
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const open = (k: number) => {
    setI(k);
    requestAnimationFrame(() => rows.current[k]?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="hidden overflow-hidden rounded-3xl bg-pd shadow-xl lg:block">
        <div className="relative h-72 md:h-96">
          {items.map((x, k) => <Photo key={x.t} src={x.image} alt={k === i ? x.t : ""} className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`} />)}
        </div>
        <div className="p-8 text-white md:p-10">
          <span className="text-sm font-bold text-gold">{cur.tag}</span>
          <h3 className="mt-1 font-display text-xl font-bold leading-snug md:text-2xl">{cur.t}</h3>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-lav/90">{cur.d}</p>
          <ArrowButton href={cur.href} variant="gold" className="mt-6">Learn more</ArrowButton>
        </div>
      </div>
      <div>
      <ul className="grid content-start gap-3">
        {items.map((x, k) => (
          <li key={x.t} ref={(el) => { rows.current[k] = el; }} className="scroll-mt-24">
            <button type="button" onMouseEnter={() => setI(k)} onFocus={() => setI(k)} onClick={() => open(k)} aria-pressed={k === i}
              className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition ${k === i ? "border-pd bg-pd text-white shadow-lg" : "border-pd/10 bg-white text-pd hover:border-pd/40"}`}>
              <span className={`font-display text-sm font-bold ${k === i ? "text-gold" : "text-v"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display text-base font-semibold md:text-lg">{x.t}</span>
              <ArrowIcon className={`h-5 w-5 transition ${k === i ? "translate-x-1 text-gold" : "text-pd/40"}`} />
            </button>
            {k === i && (
              <div className="mt-2 overflow-hidden rounded-2xl bg-pd shadow-xl lg:hidden">
                <Photo src={x.image} alt={x.t} className="aspect-[3/2] w-full" />
                <div className="p-5 text-white">
                  <span className="text-sm font-bold text-gold">{x.tag}</span>
                  <p className="mt-1 text-base leading-relaxed text-lav/90">{x.d}</p>
                  <ArrowButton href={x.href} variant="gold" className="mt-4">Learn more</ArrowButton>
                </div>
              </div>
            )}
          </li>))}
      </ul>
      <div className="mt-8"><ArrowButton href="/products">View all products</ArrowButton></div>
      </div>
    </div>
  );
}
