import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import WhatsAppBand from "@/components/layout/WhatsAppBand";
import { ScriptWord } from "@/components/ui/SectionHeading";
import BookingFormFromQuery, { BookingForm } from "@/components/booking/BookingForm";
import { getPricing } from "@/sanity/pricing";
import { getVehicles } from "@/sanity/vehicles";

export const metadata: Metadata = {
  title: "Book Your Ride",
  description: "Tell us the details and get a confirmed quote by email or WhatsApp. No payment needed to request.",
};

export default async function BookingPage() {
  const [vehicles, pricing] = await Promise.all([getVehicles(), getPricing()]);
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
        {/* the fallback is the same form without query pre-fill, so the first paint has no layout jump */}
        <Suspense fallback={<BookingForm vehicles={vehicles} pricing={pricing} />}>
          <BookingFormFromQuery vehicles={vehicles} pricing={pricing} />
        </Suspense>
      </Section>

      <WhatsAppBand next="brand" title={<>Rather book on <ScriptWord>WhatsApp?</ScriptWord></>} text="Send us your route and date and we will confirm within minutes." />

      <PageCta title="Questions before you book?" text="Our team is happy to help plan the perfect trip." primary="Contact us" primaryHref="/contact" secondary="" frond="left" />
    </main>
  );
}
