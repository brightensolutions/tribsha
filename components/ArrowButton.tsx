import Link from "next/link";
import { ArrowIcon } from "./Icons";
import { cn } from "@/lib/utils";

const v = {
  dark: { wrap: "bg-pd text-white hover:bg-p", dot: "bg-gold text-pd" },
  light: { wrap: "bg-white text-pd hover:bg-lav", dot: "bg-pd text-white" },
  ink: { wrap: "border border-white/40 bg-ink text-white hover:bg-pd", dot: "bg-gold text-pd" },
  gold: { wrap: "bg-gold text-pd hover:bg-white", dot: "bg-pd text-white" },
};
export default function ArrowButton({ href, children, variant = "dark", className }: { href: string; children: React.ReactNode; variant?: keyof typeof v; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-4 rounded-full py-2 pl-7 pr-2 text-base font-semibold shadow-lg transition", v[variant].wrap, className)}>
      {children}
      <span className={cn("grid h-10 w-10 place-items-center rounded-full transition duration-300 group-hover:translate-x-1 group-hover:-rotate-45", v[variant].dot)}><ArrowIcon className="h-5 w-5" /></span>
    </Link>
  );
}

const o = { dark: "border-pd text-pd hover:bg-pd hover:text-white", light: "border-white/50 text-white hover:bg-white hover:text-pd" };
export function OutlineButton({ href, children, variant = "dark", className }: { href: string; children: React.ReactNode; variant?: keyof typeof o; className?: string }) {
  return <Link href={href} className={cn("inline-flex items-center rounded-full border-2 px-8 py-3 text-base font-semibold transition", o[variant], className)}>{children}</Link>;
}
