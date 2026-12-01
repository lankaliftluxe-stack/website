import { cacheLife } from "next/cache";
import { createImageUrlBuilder } from "@sanity/image-url";
import { defineQuery } from "next-sanity";
import { client } from "./client";
import { vehicleDefaults, vehicles as fallback } from "./fallback";

export type Vehicle = {
  name: string;
  capacity: string;
  badge: "green" | "yellow";
  features: string[];
  image: string;
  price: string; // per day
  bestFor: string;
  category: string;
  guests: number;
  bags: number;
};

const query = defineQuery(`*[_type == "vehicle" && defined(image.asset)] | order(order asc) {
  name, capacity, badge, features, image, price, bestFor, category, guests, bags
}`);

// One fleet list for Home, the Fleet page and Booking.
export async function getVehicles(): Promise<Vehicle[]> {
  "use cache";
  cacheLife("minutes"); // edits in Sanity appear on the site within about a minute
  const docs = await client.fetch(query);
  if (!docs.length) return fallback;
  const images = createImageUrlBuilder(client);
  return docs.map((d: Record<string, unknown> & { name: string; image: { asset: { _ref: string } } }) => ({
    ...vehicleDefaults(d.name),
    // empty fields come back as null: drop them so the defaults stay
    ...Object.fromEntries(Object.entries(d).filter(([, v]) => v !== null)),
    image: images.image(d.image).width(832).height(440).fit("crop").url(),
  }));
}
