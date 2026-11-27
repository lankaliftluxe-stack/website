import { cacheLife } from "next/cache";
import { createImageUrlBuilder } from "@sanity/image-url";
import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import VehicleCard from "../ui/VehicleCard";

type Vehicle = { name: string; capacity: string; badge: "green" | "yellow"; features: string[]; image: string };

// Shown only while Sanity has no vehicles.
const fallback: Vehicle[] = ([
  { name: "Economy Sedan", capacity: "Up to 3 guests", badge: "green", features: ["Air conditioning", "2 large bags included", "Free Wi-Fi", "Bottled water"] },
  { name: "Comfort Sedan", capacity: "Up to 3 guests", badge: "yellow", features: ["Premium leather interior", "3 large bags included", "Free Wi-Fi", "Child seat on request"] },
  { name: "Mini Van", capacity: "Up to 6 guests", badge: "yellow", features: ["Sliding side doors", "6 bags included", "Free Wi-Fi", "Family friendly"] },
  { name: "Luxury Van", capacity: "Up to 8 guests", badge: "green", features: ["Reclining leather seats", "6 bags included", "Free Wi-Fi", "Refreshments on board"] },
  { name: "Mini Coach", capacity: "Up to 14 guests", badge: "yellow", features: ["Group travel", "10 bags included", "Guide microphone", "Air conditioning"] },
  { name: "SUV Adventure", capacity: "Up to 4 guests", badge: "yellow", features: ["Off-road ready", "4 bags included", "Free Wi-Fi", "Experienced local driver"] },
] as const).map((v, i) => ({ ...v, features: [...v.features], image: `/images/home/vehicles/${i + 1}.png` }));

const query = defineQuery(`*[_type == "vehicle" && defined(image.asset)] | order(order asc) {
  name, capacity, badge, features, image
}`);

async function getVehicles(): Promise<Vehicle[]> {
  "use cache";
  cacheLife("minutes"); // edits in Sanity appear on the site within about a minute
  const docs = await client.fetch(query);
  if (!docs.length) return fallback;
  const images = createImageUrlBuilder(client);
  return docs.map((d: Omit<Vehicle, "image"> & { image: { asset: { _ref: string } } }) => ({
    ...d,
    features: d.features ?? [],
    image: images.image(d.image).width(812).height(400).fit("crop").url(), // card photo is 406x200
  }));
}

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
        {vehicles.map((v) => <VehicleCard key={v.name} {...v} />)}
      </div>
    </Section>
  );
}
