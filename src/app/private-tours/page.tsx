import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import InputField from "@/components/ui/InputField";
import Button from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import TourCard from "@/components/ui/TourCard";
import DayCard from "@/components/ui/DayCard";
import FilterGrid from "@/components/ui/FilterGrid";
import IconFeature from "@/components/ui/IconFeature";
import ReviewCard from "@/components/ui/ReviewCard";

export const metadata: Metadata = {
  title: "Private Tours",
  description: "Tailor-made private tours of Sri Lanka with a private driver and local guide. Choose a ready-made route or build your own.",
};

const filters = ["All tours", "Culture", "Beaches", "Wildlife", "Hill country", "Day trips"];
// shortcut: prices are the design's placeholders until confirmed.
const tours = [
  { duration: "5 days", title: "Cultural Triangle", text: "Sigiriya, Dambulla, Polonnaruwa and Kandy with expert local guides.", tags: ["Culture"] },
  { duration: "4 days", title: "Hill Country and Tea", text: "Scenic train rides, tea estates and misty viewpoints around Ella.", tags: ["Hill country"] },
  { duration: "3 days", title: "South Coast Escape", text: "Golden beaches, Galle Fort and whale watching in Mirissa.", tags: ["Beaches"] },
  { duration: "2 days", title: "Yala Safari Adventure", text: "Jeep safaris in search of leopards and elephants.", tags: ["Wildlife"] },
  { duration: "1 day", title: "Tea Country Day Trip", text: "Walk through plantations and taste fresh Ceylon tea.", tags: ["Hill country", "Day trips"] },
  { duration: "2 days", title: "Kandy and Temples", text: "Sacred temples, botanical gardens and cultural shows.", tags: ["Culture"] },
];
const days = [
  { title: "Airport to Sigiriya", text: "Pickup at CMB, lunch stop and sunset at the Lion Rock." },
  { title: "Sigiriya and Dambulla", text: "Climb the fortress, visit the cave temples." },
  { title: "Polonnaruwa safari", text: "Ancient ruins by bike and an afternoon safari." },
  { title: "Kandy", text: "Temple of the Tooth and a cultural dance show." },
  { title: "Tea country and departure", text: "Scenic drive and transfer to the airport." },
];
const reasons = [
  { icon: "identity-card", title: "Licensed local guides", text: "Friendly experts who know every hidden spot." },
  { icon: "shield-badge", title: "Fully insured", text: "Modern vehicles with full passenger insurance." },
  { icon: "price-tag", title: "No hidden fees", text: "One clear price covering fuel, tolls and parking." },
  { icon: "online-chat", title: "24/7 support", text: "Reach us on WhatsApp any time during your trip." },
];
// shortcut: sample reviews from the design; replace with real, verified guest reviews.
const reviews = [
  { text: "Our driver was waiting with a sign after a long flight. Spotless van, cold water and great tips for the trip.", name: "Emma, UK" },
  { text: "Flexible, friendly and always on time. We changed our plans twice and nothing was a problem.", name: "Lukas, Germany" },
  { text: "Child seats were ready and the price matched the quote. We will book again next year.", name: "Sophie, Australia" },
];

export default function PrivateToursPage() {
  return (
    <main>
      <PageHero
        image="/images/private-tours/hero/1.jpg"
        page="Private Tours"
        title="Private tours made for"
        accent="you"
        text="Tailor-made itineraries with a private driver and local guide. Choose a ready-made route or build your own."
        primary="Plan my tour"
        primaryHref="#build"
        secondary="WhatsApp us"
      />

      <Section next="accent" frond="left">
        <SectionHeading
          eyebrow="Tour packages"
          eyebrowClass="text-text-brand"
          title={<>Choose your <ScriptWord>tour</ScriptWord></>}
          subtitle="All tours include a private vehicle, driver and flexible stops. Prices are placeholders until confirmed."
        />
        <FilterGrid
          filters={filters}
          className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3"
          items={tours.map((t, i) => ({
            key: t.title,
            tags: t.tags,
            node: <TourCard {...t} price="€000 / person" image={`/images/private-tours/grid/${i + 1}.jpg`} />,
          }))}
        />
      </Section>

      <Section tone="accent" next="brand" wave="layered" frond="right" id="build" className="gap-16! lg:flex-row">
        <div className="flex flex-1 flex-col items-start gap-5 text-derived-green-dark">
          <SectionHeading
            align="left"
            eyebrow="Custom itinerary"
            eyebrowClass="text-derived-green-dark"
            titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
            title={<>Build your <ScriptWord>own</ScriptWord> tour</>}
          />
          <p className="type-body-large -mt-1">Tell us your dates, interests and budget. We reply within a few hours with a tailored plan and fixed price.</p>
          <CheckList items={["Free custom quote", "Change plans anytime", "Local guide on request"]} iconColor="var(--color-derived-green-dark)" className="gap-4!" />
        </div>
        <Card className="w-full flex-1 p-6 lg:p-8">
          <form action="/booking" className="flex flex-col gap-4">
            <input type="hidden" name="service" value="Private tour" />
            <InputField name="name" label="Full name" placeholder="Your name" autoComplete="name" />
            <InputField name="email" type="email" label="Email" icon="mail" placeholder="you@email.com" autoComplete="email" />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <InputField name="dates" label="Travel dates" icon="calendar" placeholder="Select dates" />
              <InputField name="passengers" label="Travellers" icon="person" placeholder="2 adults" />
            </div>
            <InputField name="interests" label="Interests" placeholder="Culture, beaches, wildlife" />
            <Button type="submit" className="w-full">Request my plan</Button>
          </form>
        </Card>
      </Section>

      <Section tone="brand" next="page" frond="left">
        <SectionHeading tone="brand" eyebrow="Sample route" title={<>5 days in the <ScriptWord>Cultural Triangle</ScriptWord></>} />
        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-start">
          {days.map((d, i) => <DayCard key={d.title} day={i + 1} {...d} />)}
        </div>
      </Section>

      <Section next="accent" wave="layered" frond="right">
        <SectionHeading eyebrow="Why travel with us" eyebrowClass="text-text-brand" title={<>Travel with <ScriptWord>confidence</ScriptWord></>} />
        <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => <IconFeature key={r.title} {...r} stacked textClass="text-text-secondary" />)}
        </div>
      </Section>

      <Section tone="accent" next="brand" frond="left">
        <SectionHeading
          eyebrow="Guest reviews"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>Happy <ScriptWord>travellers</ScriptWord></>}
        />
        <div className="grid w-full gap-6 md:grid-cols-3 md:items-start">
          {reviews.map((r) => <ReviewCard key={r.name} {...r} className="w-full" />)}
        </div>
      </Section>

      <PageCta title="Let us plan your perfect trip" text="Share your dates and ideas and get a custom quote within hours." primary="Plan my tour" primaryHref="#build" />
    </main>
  );
}
