"use client";
import { useEffect, useState } from "react";
import { MailIcon, PhoneIcon, ChevronIcon } from "./Icons";
import { site } from "@/lib/site";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.94 9.94 0 1 0 12.04 2zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.89.9-3-.2-.31a8.1 8.1 0 1 1 6.8 3.73zm4.44-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.94-1.2 7.3 7.3 0 0 1-1.34-1.67c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.64.58.25 1.03.4 1.38.5.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
  </svg>
);

const btn = "grid h-11 w-11 place-items-center rounded-full shadow-lg ring-2 ring-white transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/60 md:h-12 md:w-12";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 300);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const tel = site.phone.replace(/[^\d+]/g, "");
  const wa = site.phone.replace(/\D/g, "");
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col items-center gap-2.5 md:bottom-6 md:right-6 md:gap-3">
      <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${btn} bg-[#25D366] text-white`}><WhatsAppIcon className="h-6 w-6" /></a>
      <a href={`mailto:${site.email}`} aria-label="Send an email" className={`${btn} bg-white text-[#EA4335]`}><MailIcon className="h-5 w-5" /></a>
      <a href={`tel:${tel}`} aria-label="Call us" className={`${btn} bg-[#1E88E5] text-white`}><PhoneIcon className="h-5 w-5" /></a>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`${btn} bg-gold text-pd ${showTop ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
      >
        <ChevronIcon className="h-5 w-5 rotate-180" />
      </button>
    </div>
  );
}
