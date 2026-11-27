// The design's content: shown while Sanity has none, and imported by `npm run seed`.
// shortcut: reviews and "€000" prices are placeholders; replace with real, verified ones before launch.

// Six identical placeholders so the carousel has two pages.
export const reviews = Array.from({ length: 6 }, () => ({
  text: "Placeholder for a real guest review. Short, specific and honest feedback about the driver, vehicle and trip.",
  name: "Guest name",
  detail: "Country, trip type",
}));

export const airportRoutes = [
  { title: "CMB → Negombo", meta: "25 min · 10 km" },
  { title: "CMB → Colombo", meta: "45 min · 35 km" },
  { title: "CMB → Galle", meta: "2 hrs · 140 km" },
  { title: "CMB → Bentota", meta: "1.5 hrs · 95 km" },
  { title: "CMB → Kandy", meta: "3 hrs · 115 km" },
  { title: "CMB → Sigiriya", meta: "4 hrs · 170 km" },
  { title: "CMB → Ella", meta: "7 hrs · 250 km" },
  { title: "CMB → Mirissa", meta: "3.5 hrs · 190 km" },
].map((r, i) => ({ ...r, price: "From €000", image: `/images/airport-transfers/routes/${i + 1}.jpg` }));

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
