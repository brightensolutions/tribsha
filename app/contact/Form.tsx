"use client";
import { h2 } from "@/components/Section";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { ArrowIcon, ChevronIcon } from "@/components/Icons";

const label = "block text-sm font-semibold text-pd";
const field = "mt-2 w-full rounded-xl border border-pd/15 bg-lav/40 px-4 py-3.5 text-base text-ink placeholder:text-ink/40 transition hover:border-pd/30 focus:border-gold focus:bg-white focus:outline-none focus:ring-4 focus:ring-gold/25";
export default function Form() {
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true); setError("");
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget).entries());
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const out = await res.json().catch(() => ({ ok: false }));
      if (res.ok && out.ok) setDone(true);
      else setError(out.error || "We could not send your message right now.");
    } catch {
      setError("We could not send your message. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  }
  if (done) return (
    <div role="status" className="rounded-3xl border border-pd/10 bg-white p-8 shadow-xl shadow-pd/5 md:p-10">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-pd"><ArrowIcon className="h-5 w-5" /></span>
      <h3 className="mt-5 text-pd font-display text-xl font-bold leading-snug md:text-2xl">Thank you.</h3>
      <p className="mt-2 text-ink/75">Your message has reached our team. We will get back to you soon.</p>
    </div>
  );
  return (
    <form className="relative rounded-3xl border border-pd/10 bg-white p-6 shadow-xl shadow-pd/5 md:p-10" onSubmit={submit}>
      <p className="text-sm font-bold uppercase tracking-wide text-p">Get in touch</p>
      <h2 className={`${h2} mt-2 text-pd`}>Tell us about your business</h2>
      <div className="mt-2 h-1 w-14 rounded bg-gold" />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <label className={label}>Full name<input className={field} name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label className={label}>Email<input className={field} name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
        <label className={label}>Business name<input className={field} name="business" required autoComplete="organization" placeholder="Your business" /></label>
        <label className={label}>Sector
          <span className="relative block">
            <select className={`${field} appearance-none pr-11`} name="sector" defaultValue=""><option value="" disabled>Select a sector</option><option>Agriculture</option><option>Food processing</option><option>Hospitality</option><option>Other</option></select>
            <ChevronIcon className="pointer-events-none absolute right-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-p" />
          </span>
        </label>
        <label className={`${label} md:col-span-2`}>Where do you want to scale?<textarea className={`${field} resize-y`} name="aspiration" rows={5} placeholder="Share your aspiration, market or goal" /></label>
      </div>
      {/* Hidden from people; spam bots tend to fill it in */}
      <label aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      {error && (
        <p role="alert" className="mt-6 border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
          {error} You can also reach us at <a className="font-semibold underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a> or <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      <button type="submit" disabled={sending} className="group mt-8 disabled:cursor-wait disabled:opacity-70 inline-flex items-center gap-4 rounded-full bg-pd py-2 pl-7 pr-2 text-base font-semibold text-white shadow-lg transition hover:bg-p focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40">
        {sending ? "Sending…" : "Send message"}
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-pd transition duration-300 group-hover:translate-x-1 group-hover:-rotate-45"><ArrowIcon className="h-5 w-5" /></span>
      </button>
    </form>
  );
}
