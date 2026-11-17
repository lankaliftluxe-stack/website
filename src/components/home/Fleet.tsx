import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import VehicleCard from "../ui/VehicleCard";

const vehicles = [
  { name: "Economy Sedan", capacity: "Up to 3 guests", badge: "green", features: ["Air conditioning", "2 large bags included", "Free Wi-Fi", "Bottled water"] },
  { name: "Comfort Sedan", capacity: "Up to 3 guests", badge: "yellow", features: ["Premium leather interior", "3 large bags included", "Free Wi-Fi", "Child seat on request"] },
  { name: "Mini Van", capacity: "Up to 6 guests", badge: "yellow", features: ["Sliding side doors", "6 bags included", "Free Wi-Fi", "Family friendly"] },
  { name: "Luxury Van", capacity: "Up to 8 guests", badge: "green", features: ["Reclining leather seats", "6 bags included", "Free Wi-Fi", "Refreshments on board"] },
  { name: "Mini Coach", capacity: "Up to 14 guests", badge: "yellow", features: ["Group travel", "10 bags included", "Guide microphone", "Air conditioning"] },
  { name: "SUV Adventure", capacity: "Up to 4 guests", badge: "yellow", features: ["Off-road ready", "4 bags included", "Free Wi-Fi", "Experienced local driver"] },
] as const;

export default function Fleet() {
  return (
    <Section sprigs next="brand" wave="swell" frond="right">
      <SectionHeading
        eyebrow="Our fleet"
        title={<>Choose the right <ScriptWord>vehicle</ScriptWord> for your journey</>}
        subtitle="Clean, air-conditioned and fully insured vehicles for every group size."
      />
      <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v, i) => <VehicleCard key={v.name} {...v} features={[...v.features]} image={`/images/home/vehicles/${i + 1}.png`} />)}
      </div>
    </Section>
  );
}
