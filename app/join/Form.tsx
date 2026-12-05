"use client";
import { useState } from "react";

const field = "mt-1.5 w-full rounded-xl border border-pd/20 bg-white px-4 py-3 text-ink";
export default function Form() {
  const [done, setDone] = useState(false);
  if (done) return <div role="status" className="rounded-2xl border border-pd/10 bg-white p-8"><h3 className="font-display text-2xl text-pd">Thank you.</h3><p className="mt-2 text-ink/75">We have noted your application and will respond after review.</p></div>;
  return (
    <form className="grid gap-5" onSubmit={(e) => { e.preventDefault(); /* TODO: send to your API or email service */ setDone(true); }}>
      <label className="text-sm font-semibold text-pd">Full name<input className={field} name="name" required autoComplete="name" /></label>
      <label className="text-sm font-semibold text-pd">Email<input className={field} name="email" type="email" required autoComplete="email" /></label>
      <label className="text-sm font-semibold text-pd">Business name<input className={field} name="business" required autoComplete="organization" /></label>
      <label className="text-sm font-semibold text-pd">Sector
        <select className={field} name="sector" defaultValue=""><option value="" disabled>Select a sector</option><option>Agriculture</option><option>Food processing</option><option>Food and beverage</option><option>Other</option></select>
      </label>
      <label className="text-sm font-semibold text-pd">Where do you want to scale?<textarea className={field} name="aspiration" rows={4} /></label>
      <button type="submit" className="rounded-full bg-pd px-7 py-3 font-semibold text-white transition hover:bg-p">Submit application</button>
    </form>
  );
}
