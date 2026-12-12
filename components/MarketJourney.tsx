import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { ArrowIcon } from "./Icons";
import { h2, subhead } from "./Section";
import { cn } from "@/lib/utils";

export type Point = { title: string; desc: string; steps: string[]; image: string; fallback?: string; tag?: string };
type Props = { kicker?: string; title: string; accent?: string; lead: string; body?: string; cta?: { href: string; label: string }; points: Point[] };

const swipe =
  "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4";

/** Header on top, then the four points as image cards. The first three are a journey (arrows join them); the last is the means. */
export default function MarketJourney({ title, lead, cta, points }: Props) {
  return (
    <div>
      <div>
        <h2 className={cn(h2, "text-pd")}>{title}</h2>
        <p className={cn(subhead, "text-ink/70")}>{lead}</p>
      </div>

      <div className="mt-10 md:mt-12">
        <div className={swipe}>
          {points.map((p, i) => {
            const last = i === points.length - 1;
            return (
              <div key={p.title} className="relative w-[82%] shrink-0 snap-start md:w-auto md:shrink">
              <article className={cn("group relative isolate flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl bg-pd p-5 text-white shadow-lg lg:aspect-[4/5] lg:min-h-0 lg:p-6", last && "ring-2 ring-gold")}>
                <Photo src={p.image} fallback={p.fallback} alt="" className="absolute inset-0 -z-20 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 from-20% via-black/55 via-50% to-black/0 to-80%" />
                <div className="flex items-start justify-between">
                  <span aria-hidden />
                  {p.tag && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-pd">{p.tag}</span>}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug md:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/85">{p.desc}</p>
                  <ul className="mt-4 grid gap-2 border-t border-white/25 pt-4">
                    {p.steps.map((s) => (
                      <li key={s} className="flex items-center gap-2.5 text-sm font-semibold"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{s}</li>
                    ))}
                  </ul>
                </div>
              </article>
              {!last && (
                <span aria-hidden className="absolute -right-7 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-gold text-pd shadow-lg lg:grid"><ArrowIcon className="h-4 w-4" /></span>
              )}
              </div>
            );
          })}
        </div>
      </div>

      {cta && <ArrowButton href={cta.href} className="mt-8">{cta.label}</ArrowButton>}
    </div>
  );
}
