import { cacheLife } from "next/cache";
import { createImageUrlBuilder } from "@sanity/image-url";
import { defineQuery } from "next-sanity";
import { client } from "@/sanity/client";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import ExperienceCard from "../ui/ExperienceCard";
import Button from "../ui/Button";

// shortcut: ratings and prices are the design's placeholders ("★ 0.0", "€000"); fill in real values before launch.
// Shown only while Sanity has no experiences.
const fallback = [
  { title: "Sigiriya", subtitle: "Ancient Rock Fortress", description: "Climb the rock fortress with a private guide, then visit the nearby cave temples.", meta: "2 to 3 days" },
  { title: "Ella", subtitle: "Misty Hills and Train Rides", description: "Ride the scenic train past tea estates and see the Nine Arch Bridge.", meta: "2 days" },
  { title: "Kandy", subtitle: "Temple of the Tooth", description: "Explore the Temple of the Tooth and walk the lakeside at sunset.", meta: "1 to 2 days" },
  { title: "Galle", subtitle: "Colonial Fort and Coast", description: "Walk the colonial fort walls and watch the sunset over the Indian Ocean.", meta: "1 day" },
  { title: "Yala", subtitle: "Safari and Wildlife", description: "Safari drives with a licensed guide to spot elephants, leopards and birds.", meta: "1 to 2 days" },
  { title: "Nuwara Eliya", subtitle: "Tea Country", description: "Visit misty tea plantations and a traditional tea factory tour.", meta: "2 days" },
  { title: "Mirissa", subtitle: "Beaches and Whales", description: "Relax on the beach and join a whale watching trip in season.", meta: "2 to 3 days" },
  { title: "Colombo", subtitle: "Culture and Food", description: "Discover markets, temples and street food in the capital city.", meta: "1 day" },
].map((e, i) => ({ ...e, tags: "Private driver · Guide · Entry tickets", rating: "★ 0.0", price: "€000", image: `/images/home/top-experiences/${i + 1}.jpg` }));

const query = defineQuery(`*[_type == "experience" && defined(image.asset)] | order(order asc) {
  title, subtitle, description, tags, meta, price, rating, image
}`);

async function getExperiences() {
  "use cache";
  cacheLife("minutes"); // edits in Sanity appear on the site within about a minute
  const docs = await client.fetch(query);
  if (!docs.length) return fallback;
  const images = createImageUrlBuilder(client);
  return docs.map((d: (typeof fallback)[number] & { image: { asset: { _ref: string } } }) => ({
    ...d,
    image: images.image(d.image).width(600).height(850).fit("crop").url(), // card is 296x420
  }));
}

export default async function TopExperiences() {
  const experiences = await getExperiences();
  return (
    <Section tone="brand" frond="left">
      <SectionHeading
        tone="brand"
        eyebrow="Top experiences"
        title={<>Discover the best <ScriptWord>of</ScriptWord> Sri Lanka</>}
        subtitle="Hand-picked destinations, planned around you and driven by a local who knows the way."
      />
      <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((e: (typeof fallback)[number]) => <ExperienceCard key={e.title} {...e} className="w-full" />)}
      </div>
      <Button variant="accent" href="/experiences">View All Experiences</Button>
    </Section>
  );
}
