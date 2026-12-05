"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function CardSpotlight({ children, className, color = "rgba(214,160,68,0.25)" }: { children: React.ReactNode; className?: string; color?: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div className={cn("group relative overflow-hidden", className)}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); }}>
      <div aria-hidden className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${color}, transparent 80%)` }} />
      <div className="relative">{children}</div>
    </div>
  );
}
