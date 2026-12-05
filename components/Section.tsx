import { cn } from "@/lib/utils";
export const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn("py-12 md:py-16", className)}><div className={shell}>{children}</div></section>;
}
export function Heading({ title, sub, light, center, split }: { title: string; sub?: string; light?: boolean; center?: boolean; split?: boolean }) {
  const t = cn(h2, light ? "text-white" : "text-pd");
  const st = cn("text-lg leading-relaxed", light ? "text-lav/80" : "text-ink/70");
  if (split) return <div className="mb-10 grid items-end gap-4 lg:grid-cols-[1.15fr_1fr] lg:gap-16"><h2 className={t}>{title}</h2>{sub && <p className={cn(st, "lg:pb-1")}>{sub}</p>}</div>;
  return (
    <div className={cn("mb-10", center && "text-center")}>
      <h2 className={cn(t, "max-w-3xl", center && "mx-auto")}>{title}</h2>
      {sub && <p className={cn(st, "mt-4 max-w-2xl", center && "mx-auto")}>{sub}</p>}
    </div>
  );
}
export const h2 = "font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]";

export const btn = "inline-flex items-center rounded-full bg-pd px-8 py-3 text-base font-semibold text-white transition hover:bg-p";
