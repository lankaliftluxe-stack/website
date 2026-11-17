import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import WhatsAppBand from "@/components/layout/WhatsAppBand";
import StepperStep from "@/components/ui/StepperStep";
import { ScriptWord } from "@/components/ui/SectionHeading";
import BookingFormFromQuery, { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Your Ride",
  description: "Tell us the details and get a confirmed quote by email or WhatsApp. No payment needed to request.",
};

const steps = ["Trip", "Vehicle", "Details", "Confirm"];

export default function BookingPage() {
  return (
    <main>
      <PageHero
        image="/images/booking/hero/1.jpg"
        page="Book / Get a quote"
        title="Book your"
        accent="ride"
        text="Tell us the details and get a confirmed quote by email or WhatsApp. No payment needed to request."
      />

      <Section next="accent" frond="left" className="gap-10!">
        <div className="flex flex-wrap justify-center gap-6">
          {steps.map((s, i) => <StepperStep key={s} step={i + 1} label={s} active={i === 0} />)}
        </div>
        {/* the fallback is the same form without query pre-fill, so the first paint has no layout jump */}
        <Suspense fallback={<BookingForm />}>
          <BookingFormFromQuery />
        </Suspense>
      </Section>

      <WhatsAppBand next="brand" title={<>Rather book on <ScriptWord>WhatsApp?</ScriptWord></>} text="Send us your route and date and we will confirm within minutes." />

      <PageCta title="Questions before you book?" text="Our team is happy to help plan the perfect trip." primary="Contact us" primaryHref="/contact" secondary="" frond="left" />
    </main>
  );
}
