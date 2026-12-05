import type { Metadata } from "next";
import Photo from "@/components/Photo";
import PageHero from "@/components/PageHero";
import Form from "./Form";
import { Section } from "@/components/Section";
import { img } from "@/lib/images";
import { site } from "@/lib/site";
import { PhoneIcon, MailIcon, PinIcon } from "@/components/Icons";
export const metadata: Metadata = { title: "Contact" };

const info = [
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}`, Icon: PhoneIcon },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
  { label: "Address", value: site.address, href: undefined, Icon: PinIcon },
];

export default function Contact() {
  return (
    <>
      <PageHero kicker="Contact" image={img.handshake} title="Join the tribe." sub="Membership is by selection and limited in number. Share your business and your aspiration, and we will be in touch." />
      <Section>
        <div className="grid gap-14 md:grid-cols-2">
          <Form />
          <div>
            <Photo src={img.team} alt="A team collaborating" className="h-64 w-full rounded-2xl" />
            <h3 className="mt-8 text-pd font-display text-xl font-bold leading-snug md:text-2xl">What happens next</h3>
            <p className="mt-3 text-ink/75">We review each message for fit with the tribe and the three pillars.</p>
            <p className="mt-3 text-ink/75">Selected members are introduced to the network and agree priorities across Connect, Grow and Govern.</p>
            <div className="mt-8 grid gap-4">
              {info.map(({ label, value, href, Icon }) => {
                const body = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold"><Icon className="h-5 w-5" /></span>
                    <span>
                      <span className="block text-sm font-semibold uppercase tracking-wide text-p">{label}</span>
                      <span className="mt-1 block break-words text-base text-ink/80">{value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-4 rounded-2xl border border-pd/10 bg-white p-5 shadow-sm transition hover:shadow-md";
                return href ? <a key={label} href={href} className={cls}>{body}</a> : <div key={label} className={cls}>{body}</div>;
              })}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
