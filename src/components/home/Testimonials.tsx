import Image from "next/image";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import ReviewCard from "../ui/ReviewCard";
import Carousel from "../ui/Carousel";

// shortcut: scores and reviews are the design's placeholders; replace with real, verified feedback before launch.
const sources = [
  { name: "Google", score: "4.9" },
  { name: "TripAdvisor", score: "5.0" },
  { name: "Facebook", score: "4.8" },
];
const review = { text: "Placeholder for a real guest review. Short, specific and honest feedback about the driver, vehicle and trip.", name: "Guest name", detail: "Country, trip type" };

function Divider() {
  return <span className="h-12 w-px bg-border-default max-sm:hidden" />;
}

export default function Testimonials() {
  return (
    <Section tone="brand" sprigs next="page" frond="left">
      <SectionHeading
        tone="brand"
        eyebrowClass="text-text-on-brand"
        eyebrow="Guest reviews"
        title={<>What our <ScriptWord>guests</ScriptWord> say</>}
        subtitle="Placeholder reviews. Replace with real, verified guest feedback before launch."
      />

      <div className="flex flex-wrap items-center justify-center gap-8 rounded-[3px] bg-bg-surface px-8 py-5 text-text-primary">
        <div className="flex items-center gap-4">
          <span className="type-h2 text-text-brand">4.9</span>
          <div className="flex flex-col gap-1">
            <span className="type-body-bold">Excellent</span>
            <Image src="/icons/ui/stars-small.svg" alt="5 out of 5 stars" width={92} height={16} />
            <span className="type-caption text-text-secondary">Based on 280+ reviews</span>
          </div>
        </div>
        {sources.map((s) => (
          <div key={s.name} className="flex items-center gap-8">
            <Divider />
            <div className="flex flex-col gap-0.5">
              <span className="type-caption text-text-secondary">{s.name}</span>
              <span className="flex items-center gap-1.5 type-h5">{s.score} <Image src="/icons/ui/star.svg" alt="" width={16} height={16} /></span>
            </div>
          </div>
        ))}
      </div>

      {/* shortcut: six identical placeholder reviews so the carousel has two pages; replace with real reviews. */}
      <Carousel label="Guest reviews">
        {Array.from({ length: 6 }, (_, i) => <ReviewCard key={i} {...review} className="w-full" />)}
      </Carousel>
    </Section>
  );
}
