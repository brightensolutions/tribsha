"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Photo from "./Photo";
import { ArrowIcon } from "./Icons";
import { img, home } from "@/lib/images";

const items = [
  { t: "Exhibitions and brand presence", tag: "Connect", href: "/services/trade-network", image: home.serviceExhibitions, fallback: img.exhibition, d: "Exhibition handling, branding and offline and online marketing that put your product in front of buyers." },
  { t: "Franchise network development", tag: "Connect", href: "/services/trade-network", image: home.serviceFranchise, fallback: img.handshake, d: "Franchise and channel networks that grow without losing consistency." },
  { t: "Raw material and procurement", tag: "Grow", href: "/services/enterprise-development", image: home.serviceProcurement, fallback: img.produce, d: "Sourcing strategy that protects quality, cost and supply continuity." },
  { t: "Contract farming", tag: "Grow", href: "/services/enterprise-development", image: home.serviceContractFarming, fallback: img.farm, d: "Farm-to-enterprise partnerships that stabilise supply and raise quality at the source." },
  { t: "Market research", tag: "Grow", href: "/services/enterprise-development", image: home.serviceMarketResearch, fallback: img.strategy, d: "Evidence on customers, demand and competition to steer strategy." },
  { t: "Audits and strategic initiatives", tag: "Govern", href: "/services/governance", image: home.serviceAudits, fallback: img.audit, d: "Audits of customer-related, sales and operating processes, turned into owned initiatives." },
  { t: "SOPs and organisation design", tag: "Govern", href: "/services/governance", image: home.serviceSops, fallback: img.building, d: "Documented procedures, policy and structure that scale with the business." },
  { t: "People alignment and governance", tag: "Govern", href: "/services/governance", image: home.servicePeople, fallback: img.team, d: "Accountable teams and leaders aligned to the plan, with a clear people governance framework." },
];

const pad = (k: number) => String(k + 1).padStart(2, "0");
const ease = [0.22, 1, 0.36, 1] as const;

/** Editorial service list beside a cinematic photo panel. No glass: solid tones, hairlines and a sliding gold marker. */
export default function ServiceShowcase() {
  const [i, setI] = useState(0);
  const cur = items[i];
  const reduce = useReducedMotion();
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const open = (k: number) => {
    setI(k);
    requestAnimationFrame(() => rows.current[k]?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-stretch lg:gap-14">
      {/* Photo panel */}
      <div className="relative hidden min-h-[580px] overflow-hidden rounded-[28px] bg-ink shadow-[0_40px_90px_-40px_rgba(22,10,32,0.6)] lg:block">
        <AnimatePresence initial={false}>
          <motion.div
            key={cur.t}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 1.1, ease }}
            className="absolute inset-0"
          >
            <Photo src={cur.image} fallback={cur.fallback} alt={cur.t} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pd/70 to-transparent" />

        <div className="absolute left-8 top-8 flex items-center gap-3 rounded-full bg-ink/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />{cur.tag}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur.t}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0 : 0.5, ease }}
            >
              <span className="font-display text-sm font-semibold tabular-nums tracking-[0.3em] text-gold">{pad(i)} / {pad(items.length - 1)}</span>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-white">{cur.t}</h3>
              <div className="mt-5 h-px w-16 bg-gold" />
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">{cur.d}</p>
              <Link href={cur.href} className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white">
                <span className="relative">
                  Learn more
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 group-hover:scale-x-0" />
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform delay-150 duration-500 group-hover:scale-x-100" />
                </span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-pd transition duration-300 group-hover:-rotate-45"><ArrowIcon className="h-4 w-4" /></span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Editorial list */}
      <ul className="flex flex-col border-t border-pd/10">
        {items.map((x, k) => {
          const on = k === i;
          return (
            <li key={x.t} ref={(el) => { rows.current[k] = el; }} className="relative scroll-mt-24 border-b border-pd/10 lg:flex-1">
              {on && <motion.span layoutId="svc-marker" transition={{ duration: reduce ? 0 : 0.45, ease }} aria-hidden className="absolute -left-px bottom-0 top-0 w-[3px] rounded-full bg-gold" />}
              <button
                type="button"
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => open(k)}
                aria-pressed={on}
                className="group flex w-full items-center gap-6 py-5 pl-6 pr-2 text-left lg:h-full"
              >
                <span className={`font-display text-sm font-semibold tabular-nums transition-colors ${on ? "text-gold" : "text-pd/30"}`}>{pad(k)}</span>
                <span className={`flex-1 font-display text-lg font-semibold tracking-tight transition-all duration-300 md:text-xl ${on ? "translate-x-1 text-pd" : "text-pd/50 group-hover:text-pd/80"}`}>{x.t}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${on ? "border-pd bg-pd text-gold" : "border-pd/15 text-pd/40 group-hover:border-pd/40"}`}>
                  <ArrowIcon className={`h-4 w-4 transition-transform duration-300 ${on ? "-rotate-45" : ""}`} />
                </span>
              </button>
              {on && (
                <div className="mb-5 overflow-hidden rounded-2xl bg-ink lg:hidden">
                  <Photo src={x.image} fallback={x.fallback} alt={x.t} className="aspect-[3/2] w-full" />
                  <div className="p-6 text-white">
                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{x.tag}</span>
                    <p className="mt-3 text-base leading-relaxed text-white/75">{x.d}</p>
                    <Link href={x.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white">
                      Learn more <ArrowIcon className="h-4 w-4 text-gold" />
                    </Link>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
