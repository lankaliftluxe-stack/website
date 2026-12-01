import { getVehicles } from "@/sanity/vehicles";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import VehicleCard from "../ui/VehicleCard";

export default async function Fleet() {
  const vehicles = await getVehicles();
  return (
    <Section sprigs next="brand" wave="swell" frond="right">
      <SectionHeading
        eyebrow="Our fleet"
        title={<>Choose the right <ScriptWord>vehicle</ScriptWord> for your journey</>}
        subtitle="Clean, air-conditioned and fully insured vehicles for every group size."
      />
      <div className="grid w-full gap-8 md:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((v) => <VehicleCard key={v.name} image={v.image} name={v.name} capacity={v.capacity} badge={v.badge} features={v.features} />)}
      </div>
    </Section>
  );
}
