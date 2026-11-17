import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import FeatureRow from "../ui/FeatureRow";

const rows = [
  { eyebrow: "Culture and heritage", title: "Ancient kingdoms, sacred temples and living traditions", text: "From the rock fortress of Sigiriya to the sacred city of Kandy, Sri Lanka holds thousands of years of history within a few hours of driving." },
  { eyebrow: "Beaches and coast", title: "Golden sand, turquoise water and whale watching", text: "Relax on the south coast, surf in Arugam Bay or explore the colonial charm of Galle Fort, all with a private driver at your side." },
  { eyebrow: "Tea country and wildlife", title: "Misty hills, scenic trains and safari adventures", text: "Ride the famous blue train through emerald tea estates, then head to Yala for leopards and elephants at golden hour." },
];

export default function AboutSriLanka() {
  return (
    <Section sprigs next="brand" wave="swell" frond="right" className="gap-18">
      <SectionHeading eyebrow="The island" title={<>Why travel <ScriptWord>to</ScriptWord> Sri Lanka</>} />
      {rows.map((r, i) => (
        <div key={r.title} className="w-full">
          <FeatureRow {...r} image={`/images/home/about-sri-lanka/${i + 1}.jpg`} cta="Explore More" href="/destinations" reverse={i % 2 === 1} />
        </div>
      ))}
    </Section>
  );
}
