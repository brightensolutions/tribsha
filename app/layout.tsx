import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import HideOn from "@/components/HideOn";
import FloatingActions from "@/components/FloatingActions";
import "./globals.css";

// One typeface for the whole site: headings and body text share it.
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-body", weight: ["400", "500", "600", "700", "800"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "TRIBSHA | Tribe for Business Scalability, Honouring Aspirations", template: "%s | TRIBSHA" },
  description: "TRIBSHA is a selective business tribe that connects opportunity, builds enterprise capability and strengthens governance.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body className="square-images square-cards square-buttons">
        {/* The digital visiting card (/vcard) is a standalone page without the site header, footer and buttons. */}
        <HideOn paths={["/vcard"]}><Header /></HideOn>
        <main>{children}</main>
        <HideOn paths={["/", "/vcard"]}><CtaBanner /></HideOn>
        <HideOn paths={["/vcard"]}><Footer /><FloatingActions /></HideOn>
      </body>
    </html>
  );
}
