"use client";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function Card3D({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / 25, y = (e.clientY - r.top - r.height / 2) / 25;
    el.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "rotateY(0) rotateX(0)"; };
  return (
    <div className="[perspective:1200px]" onMouseMove={move} onMouseLeave={leave}>
      <div ref={ref} className={cn("transition-transform duration-200 ease-linear [transform-style:preserve-3d]", className)}>{children}</div>
    </div>
  );
}
