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
import { getCards } from "@/sanity/getCards";
import { activities } from "@/sanity/fallback";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Safaris, temples, tea trains and street food. Add unforgettable Sri Lankan experiences to your transfer or tour.",
};

const promises = [
  { icon: "identity-card", label: "Licensed guides" },
  { icon: "shield-badge", label: "Fully insured" },
  { icon: "online-chat", label: "24/7 support" },
  { icon: "price-tag", label: "Fixed prices" },
];
const moments = Array.from({ length: 8 }, (_, i) => `/images/experiences/moments/${i + 1}.jpg`);

export default async function ExperiencesPage() {
  const things = await getCards("activity", activities, { width: 832, height: 440 });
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
          {things.map((a) => <ActivityCard key={a.title} icon={a.icon} title={a.title} text={a.text} duration={a.duration} price={a.price} image={a.image} />)}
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
