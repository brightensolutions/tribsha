import Photo from "./Photo";
import LogoArrow from "./LogoArrow";
import { h2, subhead } from "./Section";
import { cn } from "@/lib/utils";
import type { Point } from "./MarketJourney";

type Row = { label: string; points: Point[] };

const swipe =
  "-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-10";

/** Growth and excellence as one connected grid: two rows of four cards, joined by gold arrows across each row and down each column. */
export default function ModusOperandi({ title, sub, rows }: { title: string; sub: string; rows: Row[] }) {
  return (
    <div>
      <h2 className={cn(h2, "text-pd")}>{title}</h2>
      <p className={cn(subhead, "text-ink/70")}>{sub}</p>

      <div className="mt-10 md:mt-12">
        {rows.map((row, r) => (
          <div key={row.label}>
            {/* Between the rows: the same gold arrow under each column, joining each growth card to its excellence card */}
            {r > 0 && (
              <div aria-hidden className="relative hidden h-14 grid-cols-4 gap-10 lg:grid">
                {row.points.map((p) => (
                  <span key={p.title} className="flex justify-center">
                    <LogoArrow dir="down" className="h-11 w-auto self-center" />
                  </span>
                ))}
              </div>
            )}
            {r > 0 && <p className="mb-4 mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-v lg:hidden">{row.label}</p>}
            {r === 0 && <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-v lg:hidden">{row.label}</p>}

            <div className={swipe}>
              {row.points.map((p, i) => {
                const last = i === row.points.length - 1;
                return (
                  <div key={p.title} className="relative w-[82%] shrink-0 snap-start md:w-auto md:shrink">
                    <article className={cn("group relative isolate flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl bg-pd p-5 text-white shadow-lg lg:aspect-[4/5] lg:min-h-0 lg:p-6", last && "ring-2 ring-gold")}>
                      <Photo src={p.image} fallback={p.fallback} alt="" className="absolute inset-0 -z-20 h-full w-full transition-transform duration-[900ms] ease-out group-hover:scale-105" />
                      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 from-20% via-black/55 via-50% to-black/0 to-80%" />
                      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black/40 to-transparent" />
                      <div className="flex items-start justify-between gap-3">
                        <span aria-hidden />
                        {p.tag && <span className="whitespace-nowrap rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-pd">{p.tag}</span>}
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
                      <span aria-hidden className="absolute -right-10 top-1/2 hidden w-10 -translate-y-1/2 justify-center lg:flex"><LogoArrow className="h-3 w-auto" /></span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
