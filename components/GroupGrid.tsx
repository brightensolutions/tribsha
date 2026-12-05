import type { Group } from "@/lib/content";

const tint: Record<string, string> = { Offline: "bg-lav text-p", Online: "bg-v/15 text-v", Supply: "bg-p/10 text-p", Excellence: "bg-pd text-white" };

export default function GroupGrid({ groups }: { groups: Group[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((g) => (
        <div key={g.label} className="rounded-2xl border border-pd/10 bg-white p-6 shadow-sm">
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tint[g.label]}`}>{g.label}</span>
          <h3 className="mt-3 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{g.title}</h3>
          <ul className="mt-3 grid gap-2">
            {g.items.map((it) => <li key={it} className="flex gap-2 text-sm text-ink/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{it}</li>)}
          </ul>
        </div>))}
    </div>
  );
}
