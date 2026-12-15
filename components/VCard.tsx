"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { site, vcard, whatsappLink } from "@/lib/site";

// Items joined by a gold bar; the bar stays with the item before it, so a wrapped line never starts with "|".
const sep = (items: string[], cls: string) =>
  items.map((t, k) => (
    <span key={t} className="inline-flex items-center whitespace-nowrap">
      {t}
      {k < items.length - 1 && <span aria-hidden className={`mx-2.5 ${cls}`}>|</span>}
    </span>
  ));

const goldText = "text-[#A8741C]"; // darker gold that reads well on white

/** Digital visiting card in a light theme: a two-sided card that flips, with quick actions underneath. */
export default function VCard() {
  const [back, setBack] = useState(false);
  const [copied, setCopied] = useState(false);
  // Show the front first, then turn to the details once, so visitors see both sides.
  useEffect(() => { const t = setTimeout(() => setBack(true), 1600); return () => clearTimeout(t); }, []);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: `${vcard.name} | ${vcard.org}`, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    } catch { /* closed the share sheet */ }
  };

  // Official, quiet buttons: white with a thin border; each keeps its colour in a small icon circle.
  const action = "group flex items-center gap-3 border border-pd/15 bg-white px-4 py-3 text-left text-sm font-semibold text-pd shadow-[0_10px_24px_-18px_rgba(44,18,61,0.6)] transition duration-300 hover:-translate-y-0.5 hover:border-gold";
  const chip = "grid h-9 w-9 shrink-0 place-items-center rounded-full text-white";
  const face = "bg-white shadow-[0_40px_80px_-40px_rgba(44,18,61,0.45)] ring-1 ring-pd/10 [backface-visibility:hidden]";

  return (
    <section className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-[#F8F5FB] px-5 py-12 text-ink">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-v/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[26rem] w-[26rem] rounded-full bg-gold/20 blur-3xl" />

      <Image src="/logo.png" alt="" width={1400} height={416} aria-hidden className="h-auto w-32 opacity-90" />
      <p className={`mt-4 text-xs font-semibold uppercase tracking-[0.35em] ${goldText}`}>Digital visiting card</p>
      <h1 className="sr-only">{vcard.name}, {vcard.title}, {vcard.org}</h1>

      {/* The card: the back sets the height, the front covers it */}
      <div role="button" tabIndex={0} onClick={() => setBack((b) => !b)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setBack((b) => !b); } }}
        aria-label={back ? "Show the front of the card" : "Show the card details"}
        className="mt-6 w-full max-w-[680px] cursor-pointer outline-none [perspective:1800px] focus-visible:ring-2 focus-visible:ring-gold">
        <div className={`relative w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${back ? "[transform:rotateY(180deg)]" : ""}`}>

          {/* Back: photo, statement and details */}
          <div className={`${face} relative [transform:rotateY(180deg)]`}>
            <div aria-hidden className="h-1.5 bg-gradient-to-r from-pd via-v to-gold" />
            <div className="grid gap-6 p-6 sm:grid-cols-[180px_1fr] sm:gap-8 sm:p-9">
              <div className="relative mx-auto w-40 sm:mx-0 sm:w-full">
                <div aria-hidden className="absolute inset-0 translate-x-2 translate-y-2 border border-gold/70" />
                <Image src="/images/founder.webp" alt={vcard.fullName} width={1079} height={1349} className="relative aspect-[4/5] w-full object-cover object-top" />
              </div>
              <div className="text-center sm:text-left">
                <p className="font-display text-3xl font-bold tracking-tight text-pd">{vcard.name}</p>
                <p className={`mt-1 text-sm font-semibold uppercase tracking-[0.25em] ${goldText}`}>{vcard.title}, {vcard.org}</p>
                <p className={`mt-4 inline-flex items-center gap-2 whitespace-nowrap border border-gold/60 bg-gold/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px] ${goldText}`}>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /><path d="M22 9v6" /></svg>
                  {vcard.credential}
                </p>
                <blockquote className="mt-5 border-gold text-[15px] italic leading-relaxed text-ink/75 sm:border-l-2 sm:pl-4">
                  <span aria-hidden className={`font-display text-xl leading-none ${goldText}`}>“</span>{vcard.statement}<span aria-hidden className={`font-display text-xl leading-none ${goldText}`}>”</span>
                </blockquote>
              </div>
            </div>
            <div className="grid gap-3 border-t border-pd/10 bg-lav/50 px-6 py-5 text-sm sm:grid-cols-[auto_1fr] sm:items-center sm:gap-x-8 sm:px-9">
              <div className="grid gap-1.5">
                <p className="flex items-center gap-3"><span className={`w-4 text-xs font-bold ${goldText}`}>M</span><span className="text-ink">{site.phone}</span></p>
                <p className="flex items-center gap-3 break-all"><span className={`w-4 text-xs font-bold ${goldText}`}>E</span><span className="text-ink">{site.email}</span></p>
              </div>
              <p className="flex flex-wrap text-[11px] font-semibold uppercase tracking-[0.16em] text-pd/80 sm:justify-end">{sep(vcard.industries, goldText)}</p>
            </div>
          </div>

          {/* Front: logo only, with the three pillars */}
          <div className={`${face} absolute inset-0 flex flex-col items-center justify-center px-8`}>
            <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-pd via-v to-gold" />
            <Image src="/logo.png" alt="TRIBSHA, Tribe for Business Scalability Honouring Aspirations" width={1400} height={416} priority className="h-auto w-[86%] max-w-[420px]" />
            <p className="mt-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-pd sm:text-sm sm:tracking-[0.3em]">{sep(vcard.tagline, goldText)}</p>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-gold via-v to-pd" />
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-ink/45">Tap the card to flip it</p>

      {/* Actions */}
      <div className="mt-8 grid w-full max-w-[680px] gap-3">
        <a href="/vcard/shashi-singh.vcf" className="flex items-center justify-center gap-3 bg-pd px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold shadow-[0_18px_36px_-18px_rgba(44,18,61,0.8)] transition duration-300 hover:-translate-y-0.5 hover:bg-p">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="10" cy="8" r="4" /><path d="M3 21c0-4 3-7 7-7" /><path d="M18 14v7M14.5 17.5h7" /></svg>
          Save contact
        </a>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={action}><span className={`${chip} bg-[#1E6FD9]`}><PhoneIcon className="h-4 w-4" /></span>Call</a>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={action}><span className={`${chip} bg-[#1DA851]`}><WhatsAppIcon className="h-4 w-4" /></span>WhatsApp</a>
          <a href={`mailto:${site.email}`} className={action}><span className={`${chip} bg-[#D33A2F]`}><MailIcon className="h-4 w-4" /></span>Email</a>
          <button type="button" onClick={share} className={action}>
            <span className={`${chip} bg-v`}><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg></span>
            {copied ? "Link copied" : "Share"}
          </button>
        </div>
      </div>

      <Link href="/" className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-pd/60 transition hover:text-pd">Visit the TRIBSHA website</Link>
    </section>
  );
}
