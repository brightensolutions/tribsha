"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { shell } from "./Section";
import ArrowButton from "./ArrowButton";
import { ChevronIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";
import { pillars, industries } from "@/lib/content";
import { site } from "@/lib/site";

const links: [string, string][] = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/products", "Products"], ["/contact", "Contact"]];

type Item = { href: string; name: string; sub: string };
const menus: Record<string, Item[]> = {
  "/services": pillars.map((x) => ({ href: `/services/${x.slug}`, name: x.name, sub: `${x.verb}: ${x.line}` })),
  "/products": industries.map((x) => ({ href: `/products/${x.slug}`, name: x.name, sub: x.short })),
};

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  return (
    <>
      <div className="bg-pd text-[13px] text-lav sm:text-sm">
        <div className={`${shell} flex min-h-10 flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2 md:justify-between`}>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 md:gap-x-6">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition hover:text-gold"><PhoneIcon className="h-4 w-4 text-gold" />{site.phone}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-gold"><MailIcon className="h-4 w-4 text-gold" />{site.email}</a>
          </div>
          <p className="hidden items-center gap-2 md:flex"><PinIcon className="h-4 w-4 text-gold" />{site.address}</p>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-pd/10 bg-white shadow-sm">
        <div className={`${shell} flex h-20 items-center justify-between gap-6 md:h-24`}>
          <Link href="/" aria-label="TRIBSHA home"><Image src="/logo.png" alt="TRIBSHA: Tribe for Business Scalability Honouring Aspirations" width={1077} height={361} priority className="h-14 w-auto md:h-[4.5rem]" /></Link>
          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {links.map(([h, l]) => {
              const on = active(h);
              const cls = `flex items-center gap-1.5 text-[17px] font-medium transition ${on ? "text-p" : "text-ink hover:text-p"}`;
              const dot = on && <span aria-hidden className="ml-1 h-1.5 w-1.5 rounded-full bg-gold" />;
              const menu = menus[h];
              if (!menu) return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={cls}>{l}{dot}</Link>;
              return (
                <div key={h} className="group relative">
                  <Link href={h} aria-current={on ? "page" : undefined} className={cls}>{l}<ChevronIcon className="h-3.5 w-3.5 transition group-hover:rotate-180" />{dot}</Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-5 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="rounded-xl border border-pd/10 bg-white p-2 shadow-xl">
                      {menu.map((x) => (
                        <Link key={x.href} href={x.href} className="block rounded-lg px-4 py-3 transition hover:bg-lav">
                          <span className="block text-[15px] font-semibold text-pd">{x.name}</span><span className="text-sm text-ink/60">{x.sub}</span>
                        </Link>))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>
          <ArrowButton href="/contact" className="hidden !py-1.5 md:inline-flex">Join the tribe</ArrowButton>
          <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} className="relative md:hidden">
            <summary aria-label="Menu" className="grid h-12 w-12 cursor-pointer list-none place-items-center rounded-full border border-pd/25 text-pd transition hover:bg-lav [&::-webkit-details-marker]:hidden"><MenuIcon className="h-5 w-5" /></summary>
            <div onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }} className="absolute right-0 mt-3 grid w-60 gap-1 rounded-xl border border-pd/10 bg-white p-3 shadow-xl">
              {links.map(([h, l]) => (
                <div key={h}>
                  <Link href={h} className={`block rounded-lg px-3 py-2.5 text-lg font-medium ${active(h) ? "bg-lav text-p" : "text-pd hover:bg-lav"}`}>{l}</Link>
                  {menus[h]?.map((x) => <Link key={x.href} href={x.href} className="block rounded-lg py-2 pl-7 pr-3 text-base text-ink/70 hover:bg-lav hover:text-p">{x.name}</Link>)}
                </div>))}
              <ArrowButton href="/contact" className="mt-2 w-full justify-between !py-1.5">Join the tribe</ArrowButton>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}
