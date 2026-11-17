import Image from "next/image";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import ReviewCard from "../ui/ReviewCard";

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
    <Section tone="brand" next="page" frond="left">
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

      <div className="grid w-full gap-8 md:grid-cols-3">
        {[1, 2, 3].map((n) => <ReviewCard key={n} {...review} className="w-full" />)}
      </div>

      {/* shortcut: static carousel controls from the design; sliding between more reviews is not built (no animation). */}
      <div aria-hidden className="flex items-center gap-6">
        <span className="flex size-12 items-center justify-center rounded-full bg-action-accent type-h5 text-derived-green-dark">←</span>
        <span className="flex gap-2">
          <span className="size-3 rounded-full bg-action-accent" />
          <span className="size-3 rounded-full bg-derived-sand-dark" />
          <span className="size-3 rounded-full bg-derived-sand-dark" />
        </span>
        <span className="flex size-12 items-center justify-center rounded-full bg-action-accent type-h5 text-derived-green-dark">→</span>
      </div>
    </Section>
  );
}
