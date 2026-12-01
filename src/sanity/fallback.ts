// The design's content: shown while Sanity has none, and imported by `npm run seed`.
// shortcut: reviews and "€000" prices are placeholders; replace with real, verified ones before launch.

// Six identical placeholders so the carousel has two pages.
export const reviews = Array.from({ length: 6 }, () => ({
  text: "Placeholder for a real guest review. Short, specific and honest feedback about the driver, vehicle and trip.",
  name: "Guest name",
  detail: "Country, trip type",
}));

const homePrices: Record<string, string> = { "CMB → Negombo": "From €15", "CMB → Kandy": "From €65", "CMB → Galle": "From €75", "CMB → Ella": "From €130" };

export const airportRoutes = [
  { title: "CMB → Negombo", meta: "25 min · 10 km" },
  { title: "CMB → Colombo", meta: "45 min · 35 km" },
  { title: "CMB → Galle", meta: "2 hrs · 140 km" },
  { title: "CMB → Bentota", meta: "1.5 hrs · 95 km" },
  { title: "CMB → Kandy", meta: "3 hrs · 115 km" },
  { title: "CMB → Sigiriya", meta: "4 hrs · 170 km" },
  { title: "CMB → Ella", meta: "7 hrs · 250 km" },
  { title: "CMB → Mirissa", meta: "3.5 hrs · 190 km" },
].map((r, i) => ({ ...r, price: homePrices[r.title] ?? "From €000", image: `/images/airport-transfers/routes/${i + 1}.jpg` }));

export const tourFilters = ["Culture", "Beaches", "Wildlife", "Hill country", "Day trips"];

export const privateTours = [
  { duration: "5 days", title: "Cultural Triangle", text: "Sigiriya, Dambulla, Polonnaruwa and Kandy with expert local guides.", tags: ["Culture"] },
  { duration: "4 days", title: "Hill Country and Tea", text: "Scenic train rides, tea estates and misty viewpoints around Ella.", tags: ["Hill country"] },
  { duration: "3 days", title: "South Coast Escape", text: "Golden beaches, Galle Fort and whale watching in Mirissa.", tags: ["Beaches"] },
  { duration: "2 days", title: "Yala Safari Adventure", text: "Jeep safaris in search of leopards and elephants.", tags: ["Wildlife"] },
  { duration: "1 day", title: "Tea Country Day Trip", text: "Walk through plantations and taste fresh Ceylon tea.", tags: ["Hill country", "Day trips"] },
  { duration: "2 days", title: "Kandy and Temples", text: "Sacred temples, botanical gardens and cultural shows.", tags: ["Culture"] },
].map((t, i) => ({ ...t, price: "€000 / person", image: `/images/private-tours/grid/${i + 1}.jpg` }));

export const activities = [
  { icon: "hiking", title: "Wildlife Safari", text: "Half or full day jeep safaris with expert trackers.", duration: "4 to 8 hrs" },
  { icon: "wat-phra-kaew", title: "Temples and Culture", text: "Visit sacred sites with a licensed local guide.", duration: "3 to 6 hrs" },
  { icon: "beach", title: "Beach and Whales", text: "Sunrise whale watching and relaxed beach days.", duration: "3 to 5 hrs" },
  { icon: "tea-leaf", title: "Tea and Train", text: "Scenic rail rides and tea estate tastings.", duration: "4 to 7 hrs" },
  { icon: "camera", title: "Street Food Tour", text: "Taste rice and curry, hoppers and kottu.", duration: "3 hrs" },
  { icon: "lotus", title: "Yoga and Wellness", text: "Seaside yoga, Ayurveda and spa days.", duration: "2 to 4 hrs" },
].map((a, i) => ({ ...a, price: "From €000", image: `/images/experiences/grid/${i + 1}.jpg` }));

// Sample rates for the Booking estimate, used until "Booking price formula" is published in Sanity.
export const pricing = { airportTransfer: 80, privateTour: 100, eventTransport: 130, chauffeur: 110, includedPassengers: 2, extraPassengerPrice: 5 };

// Extra details per vehicle, used while the same fields are empty in Sanity.
// shortcut: these prices are samples; enter the real ones in Sanity before launch.
const details: Record<string, { price: string; category: string; guests: number; bags: number; bestFor: string }> = {
  "Economy Sedan": { price: "€50", category: "Cars", guests: 3, bags: 2, bestFor: "Best for couples" },
  "Comfort Sedan": { price: "€65", category: "Cars", guests: 3, bags: 3, bestFor: "Business travel" },
  "Mini Van": { price: "€80", category: "Vans", guests: 6, bags: 6, bestFor: "Families and groups" },
  "Luxury Van": { price: "€110", category: "Vans", guests: 8, bags: 6, bestFor: "VIP transfers" },
  "Mini Coach": { price: "€160", category: "Buses", guests: 14, bags: 10, bestFor: "Large groups" },
  "SUV Adventure": { price: "€90", category: "SUV", guests: 4, bags: 4, bestFor: "Off-road trips" },
};
export const vehicleDefaults = (name: string) => ({ features: [] as string[], ...(details[name] ?? { price: "€000", category: "Cars", guests: 3, bags: 2, bestFor: "Private travel" }) });

type Row = { name: string; capacity: string; badge: "green" | "yellow"; features: string[] };
export const vehicles = ([
  { name: "Economy Sedan", capacity: "Up to 3 guests", badge: "green", features: ["Air conditioning", "2 large bags included", "Free Wi-Fi", "Bottled water"] },
  { name: "Comfort Sedan", capacity: "Up to 3 guests", badge: "yellow", features: ["Premium leather interior", "3 large bags included", "Free Wi-Fi", "Child seat on request"] },
  { name: "Mini Van", capacity: "Up to 6 guests", badge: "yellow", features: ["Sliding side doors", "6 bags included", "Free Wi-Fi", "Family friendly"] },
  { name: "Luxury Van", capacity: "Up to 8 guests", badge: "green", features: ["Reclining leather seats", "6 bags included", "Free Wi-Fi", "Refreshments on board"] },
  { name: "Mini Coach", capacity: "Up to 14 guests", badge: "yellow", features: ["Group travel", "10 bags included", "Guide microphone", "Air conditioning"] },
  { name: "SUV Adventure", capacity: "Up to 4 guests", badge: "yellow", features: ["Off-road ready", "4 bags included", "Free Wi-Fi", "Experienced local driver"] },
] as Row[]).map((v, i) => ({ ...vehicleDefaults(v.name), ...v, image: `/images/home/vehicles/${i + 1}.png` }));
