// One-time import of the current home page cards: npm run seed (after `npx sanity login`).
import { createReadStream } from "node:fs";
import { getCliClient } from "sanity/cli";
import { activities, airportRoutes, privateTours, reviews } from "../src/sanity/fallback";

const client = getCliClient({ apiVersion: "2026-11-26" });

const packages = [
  { duration: "3 days", title: "Cultural Triangle", route: "Sigiriya · Dambulla · Polonnaruwa · Kandy", highlights: ["Climb Sigiriya Rock", "Dambulla cave temples", "Temple of the Tooth"], price: "€290" },
  { duration: "4 days", title: "Hill Country Escape", route: "Kandy · Nuwara Eliya · Ella", highlights: ["Tea estate visit", "Nine Arch Bridge", "Scenic train ride"], price: "€360" },
  { duration: "3 days", title: "Southern Coast", route: "Galle · Mirissa · Bentota", highlights: ["Galle Fort walk", "Whale watching", "Beach stays"], price: "€270" },
  { duration: "2 days", title: "Wildlife & Nature", route: "Yala · Udawalawe", highlights: ["Jeep safari in Yala", "Elephant sightings", "Nature lodge stay"], price: "€220" },
];

const experiences = [
  { title: "Sigiriya", subtitle: "Ancient Rock Fortress", description: "Climb the rock fortress with a private guide, then visit the nearby cave temples.", meta: "2 to 3 days" },
  { title: "Ella", subtitle: "Misty Hills and Train Rides", description: "Ride the scenic train past tea estates and see the Nine Arch Bridge.", meta: "2 days" },
  { title: "Kandy", subtitle: "Temple of the Tooth", description: "Explore the Temple of the Tooth and walk the lakeside at sunset.", meta: "1 to 2 days" },
  { title: "Galle", subtitle: "Colonial Fort and Coast", description: "Walk the colonial fort walls and watch the sunset over the Indian Ocean.", meta: "1 day" },
  { title: "Yala", subtitle: "Safari and Wildlife", description: "Safari drives with a licensed guide to spot elephants, leopards and birds.", meta: "1 to 2 days" },
  { title: "Nuwara Eliya", subtitle: "Tea Country", description: "Visit misty tea plantations and a traditional tea factory tour.", meta: "2 days" },
  { title: "Mirissa", subtitle: "Beaches and Whales", description: "Relax on the beach and join a whale watching trip in season.", meta: "2 to 3 days" },
  { title: "Colombo", subtitle: "Culture and Food", description: "Discover markets, temples and street food in the capital city.", meta: "1 day" },
].map((e) => ({ ...e, tags: "Private driver · Guide · Entry tickets", rating: "★ 0.0", price: "€000" }));

const vehicles = [
  { name: "Economy Sedan", capacity: "Up to 3 guests", badge: "green", features: ["Air conditioning", "2 large bags included", "Free Wi-Fi", "Bottled water"] },
  { name: "Comfort Sedan", capacity: "Up to 3 guests", badge: "yellow", features: ["Premium leather interior", "3 large bags included", "Free Wi-Fi", "Child seat on request"] },
  { name: "Mini Van", capacity: "Up to 6 guests", badge: "yellow", features: ["Sliding side doors", "6 bags included", "Free Wi-Fi", "Family friendly"] },
  { name: "Luxury Van", capacity: "Up to 8 guests", badge: "green", features: ["Reclining leather seats", "6 bags included", "Free Wi-Fi", "Refreshments on board"] },
  { name: "Mini Coach", capacity: "Up to 14 guests", badge: "yellow", features: ["Group travel", "10 bags included", "Guide microphone", "Air conditioning"] },
  { name: "SUV Adventure", capacity: "Up to 4 guests", badge: "yellow", features: ["Off-road ready", "4 bags included", "Free Wi-Fi", "Experienced local driver"] },
];

// Never overwrite or duplicate what an editor already has.
async function seed(type: string, folder: string, items: object[], ext = "jpg") {
  if (await client.fetch("count(*[_type == $type])", { type })) {
    console.log(`${type} documents already exist, nothing imported.`);
    return;
  }
  const tx = client.transaction();
  for (const [i, item] of items.entries()) {
    const asset = await client.assets.upload("image", createReadStream(`public/images/home/${folder}/${i + 1}.${ext}`), { filename: `${folder}-${i + 1}.${ext}` });
    tx.create({ _type: type, ...item, order: i + 1, image: { _type: "image", asset: { _type: "reference", _ref: asset._id } } });
  }
  await tx.commit();
  console.log(`Imported ${items.length} ${type} documents.`);
}

await seed("tourPackage", "tour-packages", packages);
await seed("experience", "top-experiences", experiences);
await seed("vehicle", "vehicles", vehicles, "png");

// These carry their own photo path (or none).
async function seedCards(type: string, items: object[]) {
  if (await client.fetch("count(*[_type == $type])", { type })) {
    console.log(`${type} documents already exist, nothing imported.`);
    return;
  }
  const tx = client.transaction();
  for (const [i, { image, ...item }] of (items as { image?: string }[]).entries()) {
    const asset = image && (await client.assets.upload("image", createReadStream(`public${image}`), { filename: `${type}-${i + 1}.jpg` }));
    tx.create({ _type: type, ...item, order: i + 1, ...(asset && { image: { _type: "image", asset: { _type: "reference", _ref: asset._id } } }) });
  }
  await tx.commit();
  console.log(`Imported ${items.length} ${type} documents.`);
}

await seedCards("review", reviews);
await seedCards("airportRoute", airportRoutes);
await seedCards("privateTour", privateTours);
await seedCards("activity", activities);
