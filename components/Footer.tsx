import Link from "next/link";
import Image from "next/image";
import { shell } from "./Section";
import { ArrowIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { pillars, industries } from "@/lib/content";
import { site } from "@/lib/site";

const nav: [string, string][] = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/products", "Products"], ["/contact", "Contact"]];
const label = "text-xs font-bold uppercase tracking-[0.18em] text-v";
const link = "text-[15px] leading-snug text-ink/75 transition hover:text-p";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white via-lav/60 to-lav pb-5 pt-8 md:pb-8 md:pt-16">
      <div className={shell}>
        <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center md:gap-8">
          <Link href="/" aria-label="TRIBSHA home"><Image src="/logo.png" alt="TRIBSHA" width={1077} height={361} className="h-16 w-auto mix-blend-multiply md:h-20" /></Link>
          <p className="font-display text-lg font-medium leading-snug text-pd md:whitespace-nowrap md:text-2xl">Together, we scale aspirations.</p>
          <Link href="/contact" className="group inline-flex items-center gap-4 rounded-full border-2 border-pd/25 py-1.5 pl-6 pr-1.5 text-base font-semibold text-pd transition hover:border-pd hover:bg-white">
            Join the tribe
            <span className="grid h-10 w-10 place-items-center rounded-full bg-pd text-gold transition duration-300 group-hover:translate-x-1 group-hover:-rotate-45"><ArrowIcon className="h-5 w-5" /></span>
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 rounded-2xl border border-pd/10 bg-white/70 p-5 shadow-sm backdrop-blur md:mt-10 md:gap-10 md:rounded-3xl md:p-8 lg:grid-cols-[1.5fr_0.8fr_1.2fr_1.2fr] lg:p-10">
          <div className="col-span-2 grid content-start gap-3 md:col-span-1 md:gap-6">
            <div>
              <p className={label}>Address</p>
              <p className="mt-1 flex gap-2 text-[15px] md:mt-2 leading-relaxed text-ink/80"><PinIcon className="mt-1 h-4 w-4 shrink-0 text-gold" />{site.address}</p>
            </div>
            <div>
              <p className={label}>Phone</p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 flex items-center gap-2 text-[15px] text-ink/80 transition hover:text-p md:mt-2"><PhoneIcon className="h-4 w-4 shrink-0 text-gold" />{site.phone}</a>
            </div>
            <div>
              <p className={label}>Email</p>
              <a href={`mailto:${site.email}`} className="mt-1 flex items-center gap-2 text-[15px] text-ink/80 transition hover:text-p md:mt-2"><MailIcon className="h-4 w-4 shrink-0 text-gold" />{site.email}</a>
            </div>
          </div>

          <nav aria-label="Footer" className="grid content-start gap-2 md:gap-3">
            <p className={label}>Navigation</p>
            {nav.map(([h, l]) => <Link key={h} href={h} className={link}>{l}</Link>)}
          </nav>

          <div className="grid content-start gap-2 md:gap-3">
            <p className={label}>Our services</p>
            {pillars.map((p) => <Link key={p.slug} href={`/services/${p.slug}`} className={link}>{p.name}</Link>)}
          </div>

          <div className="col-span-2 grid content-start gap-2 md:col-span-1 md:gap-3">
            <p className={label}>Our products</p>
            {industries.map((x) => <Link key={x.slug} href={`/products/${x.slug}`} className={link}>{x.name}</Link>)}
          </div>
        </div>

        <div className="mt-4 flex flex-col justify-between gap-1 text-xs md:mt-6 md:gap-2 text-ink/60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} TRIBSHA. All rights reserved.</p>
          <p>Designed &amp; Developed by <a href="https://brightensolutions.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-pd transition hover:text-p hover:underline">Brighten Solutions</a></p>
        </div>
      </div>
    </footer>
  );
}
