import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import FloatingActions from "@/components/FloatingActions";
import "./globals.css";

const display = Montserrat({ subsets: ["latin"], variable: "--f-display", weight: ["300", "500", "600", "700", "800", "900"], style: ["normal", "italic"] });
const body = Inter({ subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  title: { default: "TRIBSHA | Tribe for Business Scalability, Honouring Aspirations", template: "%s | TRIBSHA" },
  description: "TRIBSHA is a selective business tribe that connects opportunity, builds enterprise capability and strengthens governance.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body><Header /><main>{children}</main><CtaBanner /><Footer /><FloatingActions /></body>
    </html>
  );
}
