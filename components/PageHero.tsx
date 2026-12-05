import { shell } from "./Section";
export default function PageHero({ title, sub, kicker }: { title: string; sub: string; image?: string; kicker?: string }) {
  return (
    <section className="relative isolate flex min-h-[220px] items-center overflow-hidden bg-[#FFF7E3] bg-gradient-to-r from-lav via-[#FFF7E3] to-[#F8E3B0] md:min-h-[320px]">
      <div className={`${shell} w-full py-8`}>
        {kicker && <p className="mb-2 text-xs font-bold uppercase tracking-wide text-p md:text-sm">{kicker}</p>}
        <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-pd md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/85 md:mt-4 md:text-lg">{sub}</p>
        <div className="mt-5 h-1 w-16 rounded bg-gold" />
      </div>
    </section>
  );
}
