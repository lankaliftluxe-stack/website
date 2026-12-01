import { cacheLife } from "next/cache";
import { defineQuery } from "next-sanity";
import type { Pricing } from "@/lib/estimate";
import { client } from "./client";
import { pricing as fallback } from "./fallback";

const query = defineQuery(`*[_id == "bookingPricing"][0] {
  airportTransfer, privateTour, eventTransport, chauffeur, includedPassengers, extraPassengerPrice
}`);

// The rates behind the Booking page's estimated price. Vehicle prices come from getVehicles().
export async function getPricing(): Promise<Pricing> {
  "use cache";
  cacheLife("minutes"); // edits in Sanity appear on the site within about a minute
  const doc = await client.fetch(query);
  // empty fields come back as null: drop them so the sample values stay
  return { ...fallback, ...Object.fromEntries(Object.entries(doc ?? {}).filter(([, v]) => v !== null)) };
}
