import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import ActivityCard from "@/components/ui/ActivityCard";
import Button from "@/components/ui/Button";
import IconStrip from "@/components/ui/IconStrip";
import Gallery from "@/components/ui/Gallery";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Safaris, temples, tea trains and street food. Add unforgettable Sri Lankan experiences to your transfer or tour.",
};

// shortcut: prices are the design's placeholders until confirmed.
const activities = [
  { icon: "hiking", title: "Wildlife Safari", text: "Half or full day jeep safaris with expert trackers.", duration: "4 to 8 hrs" },
  { icon: "wat-phra-kaew", title: "Temples and Culture", text: "Visit sacred sites with a licensed local guide.", duration: "3 to 6 hrs" },
  { icon: "beach", title: "Beach and Whales", text: "Sunrise whale watching and relaxed beach days.", duration: "3 to 5 hrs" },
  { icon: "tea-leaf", title: "Tea and Train", text: "Scenic rail rides and tea estate tastings.", duration: "4 to 7 hrs" },
  { icon: "camera", title: "Street Food Tour", text: "Taste rice and curry, hoppers and kottu.", duration: "3 hrs" },
  { icon: "lotus", title: "Yoga and Wellness", text: "Seaside yoga, Ayurveda and spa days.", duration: "2 to 4 hrs" },
];
const promises = [
  { icon: "identity-card", label: "Licensed guides" },
  { icon: "shield-badge", label: "Fully insured" },
  { icon: "online-chat", label: "24/7 support" },
  { icon: "price-tag", label: "Fixed prices" },
];
const moments = Array.from({ length: 8 }, (_, i) => `/images/experiences/moments/${i + 1}.jpg`);

export default function ExperiencesPage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/hero/1.jpg"
        page="Experiences"
        title="Experiences you will"
        accent="remember"
        text="Safaris, temples, tea trains and street food. Add unforgettable moments to your transfer or tour."
        primary="Explore experiences"
        primaryHref="#adventures"
        secondary="WhatsApp us"
      />

      <Section next="brand" frond="left" id="adventures">
        <SectionHeading eyebrow="Things to do" eyebrowClass="text-text-brand" title={<>Pick your <ScriptWord>adventure</ScriptWord></>} />
        <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((a, i) => <ActivityCard key={a.title} {...a} price="From €000" image={`/images/experiences/grid/${i + 1}.jpg`} />)}
        </div>
      </Section>

      <Section tone="brand" next="accent" wave="layered" frond="right" className="gap-16! lg:flex-row">
        <div className="flex flex-col items-start gap-5 lg:flex-1">
          <SectionHeading
            align="left"
            tone="brand"
            eyebrow="Signature experience"
            title={<>A night of <ScriptWord>fire and drums</ScriptWord> in Kandy</>}
            subtitle="Watch traditional dancers, fire walkers and drummers at a cultural show. We arrange tickets, transport and a driver to wait."
          />
          <Button variant="accent" href="/booking">Add to my trip</Button>
        </div>
        <div className="relative h-75 w-full lg:h-100 lg:flex-1">
          <Image src="/images/experiences/featured/1.jpg" alt="Fire dancers at a cultural show in Kandy" fill sizes="(min-width: 1024px) 616px, 100vw" className="rounded-[3px] object-cover" />
        </div>
      </Section>

      <IconStrip items={promises} leaves={false} />

      <Section next="brand" wave="layered" frond="right">
        <SectionHeading eyebrow="Gallery" eyebrowClass="text-text-brand" title={<>Moments from <ScriptWord>our trips</ScriptWord></>} />
        <div className="w-full">
          <Gallery rows={[moments.slice(0, 4), moments.slice(4)]} height="h-60" />
        </div>
      </Section>

      <PageCta title="Add an experience to your trip" text="Tell us what you love and we will build it into your itinerary." primary="Plan my trip" frond="left" />
    </main>
  );
}
