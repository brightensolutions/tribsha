import Link from "next/link";
import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { shell } from "./Section";
import { Spotlight } from "./ui/spotlight";
import { BackgroundBeams } from "./ui/background-beams";

type Crumb = { label: string; href?: string };
type Props = { trail: Crumb[]; kicker: string; title: string; line?: string; intro: string; image: string; fallback?: string };

/** Dark spotlight hero for the service pages: breadcrumb, headline and a framed photo. */
export default function ServiceHero({ trail, kicker, title, line, intro, image, fallback }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Spotlight className="-top-40 left-0 md:-top-24 md:left-40" fill="#D6A044" />
      <BackgroundBeams className="opacity-50" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-0 -z-10 h-[460px] w-[460px] rounded-full bg-v/35 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className={`${shell} relative pb-16 pt-6 md:pb-20 md:pt-8`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            {trail.map((c, k) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? <Link href={c.href} className="text-white/55 transition hover:text-gold">{c.label}</Link> : <span aria-current="page" className="font-semibold text-white">{c.label}</span>}
                {k < trail.length - 1 && <span aria-hidden className="text-gold">/</span>}
              </li>))}
          </ol>
        </nav>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />{kicker}
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
            {line && <p className="mt-4 font-display text-xl italic text-gold/90 md:text-2xl">{line}</p>}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ArrowButton href="/contact" variant="gold">Join the tribe</ArrowButton>
              <a href="#what-we-do" className="inline-flex items-center rounded-full border border-white/35 px-7 py-3 text-base font-semibold transition hover:border-white hover:bg-white hover:text-pd">What we do</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden className="img-frame absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border border-gold/50" />
            <Photo src={image} fallback={fallback} alt={title} eager className="relative aspect-[4/3] w-full rounded-[28px] shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
