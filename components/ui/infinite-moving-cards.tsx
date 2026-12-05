import { cn } from "@/lib/utils";
export function InfiniteMovingCards({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]", className)}>
      <ul className="flex w-max min-w-full animate-scroll gap-4 py-2 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="shrink-0 whitespace-nowrap rounded-full border border-pd/10 bg-white px-7 py-3 font-display text-base font-medium text-pd shadow-sm">{t}</li>
        ))}
      </ul>
    </div>
  );
}
