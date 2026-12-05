"use client";
import { useState } from "react";
import Photo from "./Photo";
import type { Group } from "@/lib/content";

type Industry = { name: string; image: string; d: string; groups: Group[] };
const tint: Record<string, string> = { Offline: "bg-lav text-p", Online: "bg-v/15 text-v", Supply: "bg-p/10 text-p", Excellence: "bg-pd text-white" };

export default function IndustryTabs({ industries }: { industries: Industry[] }) {
  const [i, setI] = useState(0);
  const cur = industries[i];
  return (
    <div>
      <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-3">
        {industries.map((x, k) => (
          <button key={x.name} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`rounded-md border px-6 py-3 text-sm font-semibold transition ${k === i ? "border-pd bg-pd text-white" : "border-pd/20 bg-white text-pd hover:border-pd"}`}>{x.name}</button>
        ))}
      </div>
      <div role="tabpanel" className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <Photo src={cur.image} alt={cur.name} className="h-72 w-full rounded-2xl shadow-lg" />
          <h3 className="mt-6 font-display text-2xl font-bold text-pd">{cur.name}</h3>
          <p className="mt-2 leading-relaxed text-ink/75">{cur.d}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {cur.groups.map((g) => (
            <div key={g.label} className="rounded-2xl border border-pd/10 bg-white p-6 shadow-sm">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tint[g.label]}`}>{g.label}</span>
              <h4 className="mt-3 font-display text-lg font-bold text-pd">{g.title}</h4>
              <ul className="mt-3 grid gap-2">
                {g.items.map((it) => <li key={it} className="flex gap-2 text-sm text-ink/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>)}
              </ul>
            </div>))}
        </div>
      </div>
    </div>
  );
}
