"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const paths = Array.from({ length: 24 }, (_, i) => `M-${380 - i * 5} -${189 + i * 6}C-${380 - i * 5} -${189 + i * 6} -${312 - i * 5} ${216 - i * 6} ${152 - i * 5} ${343 - i * 6}C${616 - i * 5} ${470 - i * 6} ${684 - i * 5} ${875 - i * 6} ${684 - i * 5} ${875 - i * 6}`);

/** Animated beams. `rising` mirrors them vertically so the lines climb from bottom left to top right and the glow travels upward, like a growth curve. */
export function BackgroundBeams({ className, rising = false }: { className?: string; rising?: boolean }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      <svg className={cn("absolute inset-0 h-full w-full", rising && "-scale-y-100")} viewBox="0 0 696 316" fill="none" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        {paths.map((d, i) => <path key={i} d={d} stroke="#ffffff" strokeOpacity="0.07" strokeWidth="0.5" />)}
        {paths.map((d, i) => <path key={`b${i}`} d={d} stroke={`url(#beam${i})`} strokeOpacity="0.5" strokeWidth="0.6" />)}
        <defs>
          {paths.map((_, i) => (
            <motion.linearGradient key={i} id={`beam${i}`} gradientUnits="userSpaceOnUse" initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
              animate={{ x1: ["0%", "100%"], x2: ["0%", "95%"], y1: ["0%", "100%"], y2: ["0%", "93%"] }}
              transition={{ duration: 10 + ((i * 7) % 10), repeat: Infinity, ease: "easeInOut", delay: (i * 3) % 10 }}>
              <stop stopColor="#D6A044" stopOpacity="0" /><stop stopColor="#D6A044" /><stop offset="32.5%" stopColor="#7135A0" /><stop offset="100%" stopColor="#7135A0" stopOpacity="0" />
            </motion.linearGradient>))}
        </defs>
      </svg>
    </div>
  );
}
