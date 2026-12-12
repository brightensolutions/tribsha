"use client";
import { usePathname } from "next/navigation";

/** Renders its children on every page except the home page. */
export default function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}
