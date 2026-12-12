import { cn } from "@/lib/utils";
export const shell = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";
export function Section({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn("py-12 md:py-16", className)}><div className={shell}>{children}</div></section>;
}
export function Heading({ title, sub, light, center, split }: { title: string; sub?: string; light?: boolean; center?: boolean; split?: boolean }) {
  void split; // kept for compatibility: headings are always title on top, subheading below
  return (
    <div className={cn("mb-10", center && "text-center")}>
      <h2 className={cn(h2, light ? "text-white" : "text-pd")}>{title}</h2>
      {sub && <p className={cn(subhead, light ? "text-lav/80" : "text-ink/70", center && "mx-auto")}>{sub}</p>}
    </div>
  );
}
/** One heading size across the site. Keep titles short so they sit on one line. */
export const h2 = "font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]";
/** One subheading style across the site (add a text colour where used). */
export const subhead = "mt-4 max-w-2xl text-lg leading-relaxed";

export const btn = "inline-flex items-center rounded-full bg-pd px-8 py-3 text-base font-semibold text-white transition hover:bg-p";
