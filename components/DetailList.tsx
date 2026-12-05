import type { Detail } from "@/lib/content";
export default function DetailList({ items, onLav }: { items: Detail[]; onLav?: boolean }) {
  return (
    <div className="mt-8 grid gap-7">
      {items.map((x, i) => (
        <div key={x.t} className="border-l-4 border-gold pl-5">
          <p className="text-sm font-bold text-v">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-1 text-pd font-display text-xl font-bold leading-snug md:text-2xl">{x.t}</h3>
          <p className="mt-2 leading-relaxed text-ink/75">{x.d}</p>
          <ul className="mt-3 flex flex-wrap gap-2">{x.chips.map((c) => <li key={c} className={`rounded-lg px-3 py-1.5 text-sm font-semibold text-pd ${onLav ? "bg-white" : "bg-lav"}`}>{c}</li>)}</ul>
        </div>))}
    </div>
  );
}
