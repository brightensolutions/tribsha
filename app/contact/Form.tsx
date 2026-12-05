"use client";
import { useState } from "react";
import { ArrowIcon, ChevronIcon } from "@/components/Icons";

const label = "block text-sm font-semibold text-pd";
const field = "mt-2 w-full rounded-xl border border-pd/15 bg-lav/40 px-4 py-3.5 text-base text-ink placeholder:text-ink/40 transition hover:border-pd/30 focus:border-gold focus:bg-white focus:outline-none focus:ring-4 focus:ring-gold/25";
export default function Form() {
  const [done, setDone] = useState(false);
  if (done) return (
    <div role="status" className="rounded-3xl border border-pd/10 bg-white p-8 shadow-xl shadow-pd/5 md:p-10">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-pd"><ArrowIcon className="h-5 w-5" /></span>
      <h3 className="mt-5 text-pd font-display text-xl font-bold leading-snug md:text-2xl">Thank you.</h3>
      <p className="mt-2 text-ink/75">We have noted your message and will respond after review.</p>
    </div>
  );
  return (
    <form className="rounded-3xl border border-pd/10 bg-white p-6 shadow-xl shadow-pd/5 md:p-10" onSubmit={(e) => { e.preventDefault(); /* TODO: send to your API or email service */ setDone(true); }}>
      <p className="text-sm font-bold uppercase tracking-wide text-p">Get in touch</p>
      <h2 className="mt-2 text-pd font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]">Tell us about your business</h2>
      <div className="mt-2 h-1 w-14 rounded bg-gold" />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className={label}>Full name<input className={field} name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label className={label}>Email<input className={field} name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
        <label className={label}>Business name<input className={field} name="business" required autoComplete="organization" placeholder="Your business" /></label>
        <label className={label}>Sector
          <span className="relative block">
            <select className={`${field} appearance-none pr-11`} name="sector" defaultValue=""><option value="" disabled>Select a sector</option><option>Agriculture</option><option>Food processing</option><option>Food and beverage</option><option>Other</option></select>
            <ChevronIcon className="pointer-events-none absolute right-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-p" />
          </span>
        </label>
        <label className={`${label} md:col-span-2`}>Where do you want to scale?<textarea className={`${field} resize-y`} name="aspiration" rows={5} placeholder="Share your aspiration, market or goal" /></label>
      </div>
      <button type="submit" className="group mt-8 inline-flex items-center gap-4 rounded-full bg-pd py-2 pl-7 pr-2 text-base font-semibold text-white shadow-lg transition hover:bg-p focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40">
        Send message
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-pd transition duration-300 group-hover:translate-x-1 group-hover:-rotate-45"><ArrowIcon className="h-5 w-5" /></span>
      </button>
    </form>
  );
}
