import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import PackageCard from "../ui/PackageCard";
import Button from "../ui/Button";

const packages = [
  { duration: "3 days", title: "Cultural Triangle", route: "Sigiriya · Dambulla · Polonnaruwa · Kandy", highlights: ["Climb Sigiriya Rock", "Dambulla cave temples", "Temple of the Tooth"], price: "€290" },
  { duration: "4 days", title: "Hill Country Escape", route: "Kandy · Nuwara Eliya · Ella", highlights: ["Tea estate visit", "Nine Arch Bridge", "Scenic train ride"], price: "€360" },
  { duration: "3 days", title: "Southern Coast", route: "Galle · Mirissa · Bentota", highlights: ["Galle Fort walk", "Whale watching", "Beach stays"], price: "€270" },
  { duration: "2 days", title: "Wildlife & Nature", route: "Yala · Udawalawe", highlights: ["Jeep safari in Yala", "Elephant sightings", "Nature lodge stay"], price: "€220" },
];

export default function TourPackages() {
  return (
    <Section sprigs next="brand" wave="swell" frond="right">
      <SectionHeading
        eyebrow="Private tour packages"
        title={<>Our most <ScriptWord>popular</ScriptWord> private tours</>}
        subtitle="Multi-day tours with your own car and driver. Sample prices, to be confirmed before launch."
      />
      <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((p, i) => <PackageCard key={p.title} {...p} image={`/images/home/tour-packages/${i + 1}.jpg`} />)}
      </div>
      <Button href="/private-tours">Plan a Custom Tour</Button>
    </Section>
  );
}
