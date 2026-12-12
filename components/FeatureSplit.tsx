import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { Card3D } from "./ui/3d-card";
import { h2, subhead } from "./Section";
import { cn } from "@/lib/utils";

type Props = { kicker?: string; title: string; accent?: string; lead: string; body: string; cta: { href: string; label: string }; image: string; alt: string; reverse?: boolean; children?: React.ReactNode; shape?: string };
export default function FeatureSplit({ title, lead, body, cta, image, alt, reverse, children, shape }: Props) {
  return (
    <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
      <div className={cn(reverse && "lg:order-2")}>
        <h2 className={cn(h2, "text-pd")}>{title}</h2>
        <p className={cn(subhead, "text-ink/70")}>{lead}</p>
        <p className="mt-5 text-base leading-relaxed text-ink/70">{body}</p>
        {children}
        <ArrowButton href={cta.href} className="mt-8">{cta.label}</ArrowButton>
      </div>
      <div className={cn("relative pb-6 lg:sticky lg:top-28", reverse ? "pr-6" : "pl-6")}>
        <div aria-hidden className={cn("absolute bottom-0 h-[72%] w-[62%] rounded-[2rem] bg-lav", reverse ? "right-0" : "left-0", shape)} />
        <Card3D className="relative"><Photo src={image} alt={alt} className="h-[420px] w-full rounded-[2rem] shadow-xl md:h-[520px] lg:h-[600px]" /></Card3D>
      </div>
    </div>
  );
}
