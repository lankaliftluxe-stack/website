import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import RatingBar from "@/components/ui/RatingBar";
import ReviewCard from "@/components/ui/ReviewCard";
import Button from "@/components/ui/Button";
import Gallery from "@/components/ui/Gallery";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Real stories from guests who explored Sri Lanka with LankaLiftLuxe.",
};

// shortcut: rating, counts and reviews are the design's placeholders until the client supplies real ones.
const bars = [
  { label: "5 stars", percent: 62.5 },
  { label: "4 stars", percent: 9 },
  { label: "3 stars", percent: 3 },
  { label: "2 stars", percent: 1.7 },
  { label: "1 star", percent: 1.7 },
];
const reviews = [
  { text: "Our driver was waiting with a sign after a long flight. Spotless van, cold water and great tips for the trip.", name: "Emma, UK" },
  { text: "Flexible, friendly and always on time. We changed our plans twice and nothing was a problem.", name: "Lukas, Germany" },
  { text: "Child seats were ready and the price matched the quote. We will book again next year.", name: "Sophie, Australia" },
];
const photos = Array.from({ length: 4 }, (_, i) => `/images/reviews/guest-photos/${i + 1}.jpg`);

export default function ReviewsPage() {
  return (
    <main>
      <PageHero
        image="/images/reviews/hero/1.jpg"
        page="Reviews"
        title="Loved by travellers from"
        accent="everywhere"
        text="Real stories from guests who explored Sri Lanka with us. Placeholder reviews until the client supplies real ones."
        primary="Write a review"
        primaryHref="#share"
        secondary="Plan my trip"
        secondaryHref="/booking"
      />

      <Section next="brand" frond="left" className="gap-12! lg:flex-row lg:gap-24!">
        <div className="flex flex-col items-start gap-5 self-stretch lg:flex-1 lg:justify-center">
          <p className="type-h1 text-text-brand">0.0</p>
          <p role="img" aria-label="5 out of 5 stars" className="type-h3 text-action-accent">★★★★★</p>
          <p className="type-body-large text-text-secondary">Based on 000 guest reviews</p>
        </div>
        <div className="flex w-full flex-col gap-5 lg:flex-1">
          {bars.map((b) => <RatingBar key={b.label} {...b} count="000" className="w-full" />)}
        </div>
      </Section>

      <Section tone="brand" next="accent" wave="layered" frond="right">
        <SectionHeading tone="brand" eyebrow="Guest stories" title={<>What our <ScriptWord>guests</ScriptWord> say</>} />
        <div className="grid w-full gap-6 md:grid-cols-3 md:items-start">
          {[...reviews, ...reviews].map((r, i) => <ReviewCard key={i} {...r} className="w-full text-text-primary" />)}
        </div>
      </Section>

      <Section tone="accent" next="page" frond="left" id="share" className="gap-6!">
        <SectionHeading
          eyebrow="Your voice matters"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>Share your <ScriptWord>experience</ScriptWord></>}
        />
        <p className="-mt-2 text-center type-body-large text-derived-green-dark">Travelled with us? Tell future guests how your trip went.</p>
        {/* shortcut: both buttons go to the contact page until the client shares its review and Google profile links */}
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button href="/contact">Write a review</Button>
          <Button href="/contact">Review on Google</Button>
        </div>
      </Section>

      <Section next="brand" wave="layered" frond="right">
        <SectionHeading eyebrow="Guest photos" eyebrowClass="text-text-brand" title={<>Moments you <ScriptWord>shared</ScriptWord></>} />
        <div className="w-full">
          <Gallery rows={[photos]} height="h-60" />
        </div>
      </Section>

      <PageCta title="Join our happy travellers" text="Book your transfer or tour and create your own Sri Lanka story." primary="Book now" frond="left" />
    </main>
  );
}
