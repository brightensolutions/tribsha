"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { shell } from "./Section";
import ArrowButton from "./ArrowButton";
import { ChevronIcon, MailIcon, MenuIcon, PhoneIcon, LinkedInIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";
import { pillars, industries } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

const links: [string, string][] = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/industries", "Industries"], ["/contact", "Contact"]];

type Item = { href: string; name: string };
const menus: Record<string, Item[]> = {
  "/services": pillars.map((x) => ({ href: `/services/${x.slug}`, name: x.name })),
  "/industries": industries.map((x) => ({ href: `/industries/${x.slug}`, name: x.name })),
};
const socials = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: whatsappLink, Icon: WhatsAppIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeIcon },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // After navigating, close every dropdown: drop focus from the clicked link and ignore the hover
  // that is still over the menu until the pointer leaves it.
  const [shut, setShut] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    setOpen(false);
    if (first.current) { first.current = false; return; }
    setShut(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, [path]);
  const active = (h: string) => (h === "/" ? path === "/" : path === h || path.startsWith(h + "/"));
  return (
    <header className="sticky -top-10 z-50 border-b border-pd/10 bg-white">
      {/* Top bar: contact on the left, social on the right */}
      <div className="h-10 bg-ink text-white">
        <div className={`${shell} flex h-full items-center justify-between gap-4 text-[13px] font-semibold tracking-wide sm:text-sm`}>
          <div className="flex items-center gap-5">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition hover:text-gold"><PhoneIcon className="h-4 w-4 text-gold" /><span>{site.phone}</span></a>
            <span aria-hidden className="hidden h-3.5 w-px bg-white/20 sm:block" />
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="flex items-center gap-2 transition hover:text-gold"><MailIcon className="h-4 w-4 text-gold" /><span className="hidden sm:inline">{site.email}</span></a>
          </div>
          <ul className="flex items-center gap-1.5">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-pd"><Icon className="h-4 w-4" /></a>
              </li>))}
          </ul>
        </div>
      </div>

      <div className={`${shell} flex h-20 items-center justify-between gap-6`}>
        <Link href="/" aria-label="TRIBSHA home" className="flex shrink-0 items-center gap-3 md:gap-4">
          <Image src="/images/saraswati.webp" alt="Goddess Saraswati" width={419} height={717} priority className="h-12 w-auto md:h-16" />
          <span aria-hidden className="h-9 w-px bg-gold/60 md:h-11" />
          <Image src="/logo.png" alt="TRIBSHA: Tribe for Business Scalability Honouring Aspirations" width={1400} height={416} priority className="h-11 w-auto md:h-14" />
        </Link>

        <div className="hidden h-full flex-1 md:flex">
          <nav aria-label="Main" className="flex flex-1 items-center justify-end gap-7 lg:gap-9">
            {links.map(([h, l]) => {
              const on = active(h);
              const cls = `flex h-full items-center gap-1.5 text-[15px] font-medium tracking-wide transition ${on ? "text-p" : "text-ink hover:text-p"}`;
              const dot = on && <span aria-hidden className="ml-1 h-1.5 w-1.5 rounded-full bg-gold" />;
              const menu = menus[h];
              if (!menu) return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={cls}>{l}{dot}</Link>;
              return (
                <div key={h} onMouseEnter={() => setShut(false)} onMouseLeave={() => setShut(false)} className={`group relative flex h-full items-center ${shut ? "[&>div]:!invisible [&>div]:!opacity-0" : ""}`}>
                  <Link href={h} aria-current={on ? "page" : undefined} className={cls}>{l}<ChevronIcon className="h-3.5 w-3.5 transition group-hover:rotate-180" />{dot}</Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="rounded-xl border border-pd/10 bg-white p-2 shadow-xl">
                      {menu.map((x) => (
                        <Link key={x.href} href={x.href} className="block rounded-lg px-4 py-3 text-[15px] font-semibold text-pd transition hover:bg-lav hover:text-p">{x.name}</Link>))}
                    </div>
                  </div>
                </div>
              );
            })}
            <ArrowButton href="/contact" className="!py-1 text-[15px]">Join the tribe</ArrowButton>
          </nav>
        </div>

        <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} className="relative md:hidden">
          <summary aria-label="Menu" className="grid h-12 w-12 cursor-pointer list-none place-items-center text-pd transition hover:text-p [&::-webkit-details-marker]:hidden"><MenuIcon className="h-7 w-7" /></summary>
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
  );
}
