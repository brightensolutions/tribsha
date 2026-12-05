import { cn } from "@/lib/utils";
import Photo from "@/components/Photo";

export const BentoGrid = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("mx-auto grid max-w-6xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3", className)}>{children}</div>
);
export const BentoGridItem = ({ className, title, description, image }: { className?: string; title: string; description: string; image?: string }) => (
  <div className={cn("group/bento relative flex flex-col justify-between overflow-hidden rounded-2xl border border-pd/10 bg-white p-4 shadow-sm transition duration-200 hover:shadow-xl", className)}>
    {image ? <Photo src={image} alt={title} className="h-full min-h-32 w-full flex-1 rounded-xl transition duration-300 group-hover/bento:scale-[1.02]" /> :
      <div className="min-h-32 flex-1 rounded-xl bg-gradient-to-br from-lav to-white" />}
    <div className="pt-3 transition duration-200 group-hover/bento:translate-x-1">
      <h3 className="text-pd font-display text-xl font-bold leading-snug md:text-2xl">{title}</h3>
      <p className="mt-1 text-base text-ink/70">{description}</p>
    </div>
  </div>
);
