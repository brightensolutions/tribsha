"use client";
import { usePathname } from "next/navigation";

/** Renders its children except on the listed paths (and their sub-pages). */
export default function HideOn({ paths, children }: { paths: string[]; children: React.ReactNode }) {
  const path = usePathname() || "/";
  const hidden = paths.some((p) => (p === "/" ? path === "/" : path === p || path.startsWith(`${p}/`)));
  return hidden ? null : <>{children}</>;
}
