import type { Metadata } from "next";
import VCard from "@/components/VCard";

export const metadata: Metadata = {
  title: "Shashi Singh, Founder",
  description: "Digital visiting card of Shashi Singh, Founder of TRIBSHA. Connect | Grow | Govern.",
};

export default function VCardPage() {
  return <VCard />;
}
