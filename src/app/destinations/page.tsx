import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import FilterGrid from "@/components/ui/FilterGrid";
import PhotoTile from "@/components/ui/PhotoTile";
import CheckList from "@/components/ui/CheckList";
import Button from "@/components/ui/Button";
import IconCard from "@/components/ui/IconCard";
import Icon from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Destinations",
  description: "From ancient rock fortresses to misty tea hills and golden beaches: explore the best of Sri Lanka with a private driver.",
};

const filters = ["All", "Cultural Triangle", "Hill Country", "South Coast", "Wildlife", "East Coast"];
const places = [
  { title: "Sigiriya", text: "Ancient rock fortress", region: "Cultural Triangle" },
  { title: "Kandy", text: "Temples and culture", region: "Cultural Triangle" },
  { title: "Ella", text: "Hikes and train rides", region: "Hill Country" },
  { title: "Galle", text: "Colonial fort and coast", region: "South Coast" },
  { title: "Mirissa", text: "Beaches and whales", region: "South Coast" },
  { title: "Yala", text: "Safari adventures", region: "Wildlife" },
  { title: "Nuwara Eliya", text: "Tea plantations", region: "Hill Country" },
  { title: "Trincomalee", text: "East coast beaches", region: "East Coast" },
];
const seasons = [
  { icon: "beach", title: "South and West Coast", text: "December to April" },
  { icon: "beach", title: "East Coast", text: "May to September" },
  { icon: "tea-leaf", title: "Hill Country", text: "January to April" },
  { icon: "wat-phra-kaew", title: "Cultural Triangle", text: "All year, best Jan to Sep" },
  { icon: "hiking", title: "Wildlife Parks", text: "February to July" },
  { icon: "airplane", title: "Whale Watching", text: "November to April" },
];

export default function DestinationsPage() {
  return (
    <main>
      <PageHero
        image="/images/destinations/hero/1.jpg"
        page="Destinations"
        title="Places you will"
        accent="love"
        text="From ancient rock fortresses to misty tea hills and golden beaches. Explore the best of Sri Lanka with a private driver."
        primary="Plan my route"
        secondary="WhatsApp us"
      />

      <Section next="brand" frond="left">
        <SectionHeading eyebrow="Explore by region" eyebrowClass="text-text-brand" title={<>Where do you want to <ScriptWord>go</ScriptWord></>} />
        <FilterGrid
          filters={filters}
          className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4"
          items={places.map((p, i) => ({ key: p.title, tags: [p.region], node: <PhotoTile {...p} image={`/images/destinations/grid/${i + 1}.jpg`} /> }))}
        />
      </Section>

      <Section tone="brand" next="page" wave="layered" frond="right" className="gap-16! lg:flex-row">
        <div className="relative h-80 w-full lg:h-105 lg:flex-1">
          <Image src="/images/destinations/sigiriya/1.jpg" alt="Sigiriya rock fortress from above" fill sizes="(min-width: 1024px) 616px, 100vw" className="rounded-[3px] object-cover" />
        </div>
        <div className="flex flex-col items-start gap-5 lg:flex-1">
          <SectionHeading
            align="left"
            tone="brand"
            eyebrow="Featured destination"
            title={<>Climb the <ScriptWord>Lion Rock</ScriptWord> at sunrise</>}
            subtitle="Sigiriya is the highlight of the Cultural Triangle. We time your visit for cooler air, fewer crowds and the best light."
          />
          <CheckList
            items={["Sunrise climb with a local guide", "Pidurangala viewpoint for the best photos", "Elephant safari at Minneriya nearby"]}
            iconColor="var(--color-action-accent)"
            className="gap-4!"
          />
          <Button variant="accent" href="/booking">Plan a Sigiriya trip</Button>
        </div>
      </Section>

      <Section next="accent" frond="left" className="gap-16! lg:flex-row-reverse">
        <div className="relative h-80 w-full lg:h-105 lg:flex-1">
          <Image src="/images/destinations/ella/1.jpg" alt="Green mountains around Ella" fill sizes="(min-width: 1024px) 616px, 100vw" className="rounded-[3px] object-cover" />
        </div>
        <div className="flex flex-col items-start gap-5 lg:flex-1">
          <SectionHeading
            align="left"
            eyebrow="Featured destination"
            eyebrowClass="text-text-brand"
            title={<>Hike through <ScriptWord>Ella</ScriptWord> and the hills</>}
            subtitle="Misty viewpoints, tea estates and the famous Nine Arch Bridge. We help you plan the scenic train ride from Kandy."
          />
          <CheckList
            items={[
              { icon: "hiking", label: "Little Adam's Peak sunrise hike" },
              { icon: "tea-leaf", label: "Tea factory visit and tasting" },
              { icon: "car", label: "Scenic drive via Nuwara Eliya" },
            ]}
            className="gap-4!"
          />
          <Button href="/booking">Plan an Ella trip</Button>
        </div>
      </Section>

      <Section tone="accent" next="page" wave="layered" frond="right">
        <SectionHeading
          eyebrow="Travel planning"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>Best time to <ScriptWord>visit</ScriptWord></>}
        />
        <p className="-mt-8 max-w-120 text-center type-body text-derived-green-dark">Sri Lanka has two monsoons, so there is always a sunny coast. Here is when each region shines.</p>
        <div className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {seasons.map((s) => <IconCard key={s.title} {...s} circle />)}
        </div>
      </Section>

      <Section next="brand" frond="left" className="gap-16! lg:flex-row">
        <div className="flex flex-col items-start gap-5 lg:flex-1">
          <SectionHeading
            align="left"
            eyebrow="Plan your route"
            eyebrowClass="text-text-brand"
            title={<>See how it all <ScriptWord>connects</ScriptWord></>}
            subtitle="Drive times between the top destinations so you can plan realistic days. We build a route that fits your pace."
          />
          <Button href="/booking">Get a custom route</Button>
        </div>
        {/* shortcut: the design shows a placeholder here; swap in an embedded map once the client picks a provider. */}
        <div className="flex h-75 w-full flex-col items-center justify-center gap-2.5 rounded-[3px] bg-neutral-mist lg:h-100 lg:flex-1">
          <Icon name="pin" size={44} color="var(--color-text-brand)" />
          <p className="type-body-bold text-text-secondary">Interactive map placeholder</p>
        </div>
      </Section>

      <PageCta title="Not sure where to start?" text="Tell us your dates and interests and we will suggest the perfect route." primary="Plan my route" />
    </main>
  );
}
