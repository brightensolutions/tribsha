import ArrowButton from "./ArrowButton";
import { PhoneIcon, MailIcon } from "./Icons";
import { shell } from "./Section";
import { BackgroundBeams } from "./ui/background-beams";
import { site } from "@/lib/site";

/** Closing call to action: a full-width, compact dark band with animated beams. */
export default function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <BackgroundBeams className="opacity-70" />
      <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-v/50 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

      <div className={`${shell} relative flex flex-col items-start justify-between gap-8 py-10 md:py-12 lg:flex-row lg:items-center`}>
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />Selective membership
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight md:text-3xl">Let’s scale your aspirations</h2>
          <p className="mt-2 text-base leading-relaxed text-lav/70">A first conversation to see how TRIBSHA can partner with you on growth, people and process.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ArrowButton href="/contact" variant="gold">Join the tribe</ArrowButton>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-base font-semibold transition hover:border-white hover:bg-white hover:text-pd"><PhoneIcon className="h-4 w-4" />{site.phone}</a>
          <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:border-gold hover:text-gold"><MailIcon className="h-5 w-5" /></a>
        </div>
      </div>
    </section>
  );
}
