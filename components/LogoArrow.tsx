import { useId } from "react";

// The golden arrow from the TRIBSHA logo, redrawn as a vector so it stays crisp at any size.
// Shapes are pre-rotated so each direction has a tight frame. Aspect (width / height): right 3.07, down 0.33.
const shapes = {
  right: {
    viewBox: "-49.1 145.3 586.1 190.9",
    shaft: "M -45.1 217.0 C 94.8 220.6 247.5 213.3 380.4 214.8 L 386.0 239.7 C 249.0 242.7 93.2 245.6 -45.1 217.0 Z",
    head: "M 533.1 217.0 L 294.1 149.3 L 384.6 226.9 L 341.4 332.2 Z",
    g1: [-45.1, 217.0, 386.3, 228.0],
    g2: [226.0, 256.5, 535.8, 216.4],
  },
  down: {
    viewBox: "124.8 -76.1 190.9 586.1",
    shaft: "M 244.0 -72.1 C 240.4 67.8 247.7 220.5 246.2 353.4 L 221.3 359.0 C 218.3 222.0 215.4 66.2 244.0 -72.1 Z",
    head: "M 244.0 506.1 L 311.7 267.1 L 234.1 357.6 L 128.8 314.4 Z",
    g1: [244.0, -72.1, 233.0, 359.3],
    g2: [204.5, 199.0, 244.6, 508.8],
  },
};

export default function LogoArrow({ dir = "right", className }: { dir?: "right" | "down"; className?: string }) {
  const id = useId().replace(/:/g, "");
  const s = shapes[dir];
  return (
    <svg aria-hidden viewBox={s.viewBox} className={className} fill="none">
      <defs>
        <linearGradient id={`${id}a`} gradientUnits="userSpaceOnUse" x1={s.g1[0]} y1={s.g1[1]} x2={s.g1[2]} y2={s.g1[3]}>
          <stop offset="0" stopColor="#F3D28E" stopOpacity="0" />
          <stop offset="0.3" stopColor="#EDC06A" />
          <stop offset="1" stopColor="#DE9C1E" />
        </linearGradient>
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1={s.g2[0]} y1={s.g2[1]} x2={s.g2[2]} y2={s.g2[3]}>
          <stop offset="0" stopColor="#EDB84F" />
          <stop offset="1" stopColor="#DE9A18" />
        </linearGradient>
      </defs>
      <path d={s.shaft} fill={`url(#${id}a)`} />
      <path d={s.head} fill={`url(#${id}b)`} />
    </svg>
  );
}
