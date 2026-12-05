import type { Metadata } from "next";
import Photo from "@/components/Photo";
import Form from "./Form";
import { Section } from "@/components/Section";
import { img } from "@/lib/images";
export const metadata: Metadata = { title: "Join the tribe" };

export default function Join() {
  return (
    <>
      <section className="bg-ink px-6 pb-20 pt-40 text-white"><div className="mx-auto max-w-6xl">
        <h1 className="font-display text-4xl md:text-6xl">Join the tribe.</h1>
        <p className="mt-6 max-w-2xl text-lg text-lav/75">Membership is by selection and limited in number. Share your business and your aspiration, and we will be in touch.</p>
      </div></section>
      <Section>
        <div className="grid gap-14 md:grid-cols-2">
          <Form />
          <div>
            <Photo src={img.handshake} alt="Two partners shaking hands" className="h-64 w-full rounded-3xl" />
            <h3 className="mt-8 font-display text-2xl text-pd">What happens next</h3>
            <p className="mt-3 text-ink/75">We review each application for fit with the tribe and the pillars.</p>
            <p className="mt-3 text-ink/75">Selected members are introduced to the network and agree priorities across Connect, Grow and Govern.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
