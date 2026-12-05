import Photo from "./Photo";
import ArrowButton from "./ArrowButton";
import { PhoneIcon } from "./Icons";
import { shell } from "./Section";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export default function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-pd text-white">
      <Photo src={img.team} alt="" className="absolute inset-0 -z-20 h-full w-full object-[70%_center]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-pd/80 to-pd/30" />
      <div className={`${shell} py-20 md:py-28`}>
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]">Let’s talk about<span className="block text-3xl font-semibold md:text-4xl">scaling your aspirations</span></h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-lav/90">A first conversation helps us understand your business and see how TRIBSHA can partner with you on growth, people and process.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ArrowButton href="/contact" variant="ink">Join the tribe</ArrowButton>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-8 py-3 text-base font-semibold transition hover:bg-white hover:text-pd"><PhoneIcon className="h-4 w-4" />{site.phone}</a>
        </div>
      </div>
    </section>
  );
}
