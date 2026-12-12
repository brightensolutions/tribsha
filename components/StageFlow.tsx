export type Stage = { title: string; desc: string; steps: string[] };
const dot = ["bg-lav text-pd ring-pd/15", "bg-p text-white ring-p/20", "bg-gold text-pd ring-gold/30"];

export default function StageFlow({ stages, channelsLabel, channels }: { stages: Stage[]; channelsLabel: string; channels: string[] }) {
  return (
    <div className="mt-8">
      <ol>
        {stages.map((s, i) => (
          <li key={s.title} className="relative pl-14 pb-4 last:pb-0">
            {i < stages.length - 1 && <span aria-hidden className="absolute bottom-0 left-5 top-10 w-px bg-pd/15" />}
            <span aria-hidden className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full font-display text-base font-bold ring-4 ${dot[i % dot.length]}`}>{i + 1}</span>
            <div className="rounded-2xl border border-pd/10 bg-white p-4 shadow-sm md:p-5">
              <h3 className="font-display text-xl font-bold leading-snug text-pd md:text-2xl">{s.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-ink/70">{s.desc}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2">
                {s.steps.map((x, k) => (
                  <span key={x} className="inline-flex items-center gap-2">
                    <span className="rounded-full bg-lav px-3 py-1 text-sm font-semibold text-pd">{x}</span>
                    {k < s.steps.length - 1 && <span aria-hidden className="font-bold text-gold">→</span>}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-5 rounded-2xl bg-pd p-4 text-white md:p-5">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-gold">{channelsLabel}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {channels.map((c) => (
            <li key={c} className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold" />{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
