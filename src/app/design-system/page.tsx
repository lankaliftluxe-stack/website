import type { Metadata } from "next";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import ButtonOnDark from "@/components/ui/ButtonOnDark";
import InputField from "@/components/ui/InputField";
import Select from "@/components/ui/Select";
import Chip from "@/components/ui/Chip";
import NavLink from "@/components/ui/NavLink";
import TrustBadge from "@/components/ui/TrustBadge";
import DestinationCard from "@/components/ui/DestinationCard";
import ExperienceCard from "@/components/ui/ExperienceCard";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import Gallery from "@/components/ui/Gallery";
import ReviewCard from "@/components/ui/ReviewCard";
import FeatureRow from "@/components/ui/FeatureRow";
import IconStrip from "@/components/ui/IconStrip";
import VehicleCard from "@/components/ui/VehicleCard";
import Icon from "@/components/ui/Icon";
import MediaCard from "@/components/ui/MediaCard";
import ValueCard from "@/components/ui/ValueCard";
import TeamCard from "@/components/ui/TeamCard";
import StepCard from "@/components/ui/StepCard";
import FaqItem from "@/components/ui/FaqItem";
import Stat from "@/components/ui/Stat";
import RatingBar from "@/components/ui/RatingBar";
import StepperStep from "@/components/ui/StepperStep";
import IconStripItem from "@/components/ui/IconStripItem";
import PageHero from "@/components/layout/PageHero";
import WaveDivider from "@/components/ui/WaveDivider";
import Decor from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Design System",
  description: "Component showcase for the LankaLiftLuxe design system.",
  robots: { index: false },
};

// Internal showcase of every component, kept out of search results.
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="type-h3">{title}</h2>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </section>
  );
}

export default function DesignSystemPage() {
  const img = (n: number) => `/images/home/top-experiences/${n}.jpg`;
  const g = (n: number) => `/images/home/gallery/${n}.jpg`;
  return (
    <>
      <main className="container-page flex flex-col gap-12 py-12">
        <Block title="Button">
          {(["primary", "accent", "outline", "ghost"] as const).map((v) => (
            <div key={v} className="flex flex-col items-start gap-3">
              <Button variant={v}>{v} large</Button>
              <Button variant={v} size="medium">{v} medium</Button>
              <Button variant={v} disabled>{v} disabled</Button>
            </div>
          ))}
        </Block>
        <div className="flex flex-wrap gap-4 rounded-lg bg-bg-dark p-6">
          <ButtonOnDark>On dark large</ButtonOnDark>
          <ButtonOnDark size="medium">Medium</ButtonOnDark>
          <ButtonOnDark disabled>Disabled</ButtonOnDark>
        </div>
        <Block title="Form fields">
          <InputField label="Your Name" placeholder="Enter your name" helper="We reply within a few hours" />
          <InputField label="Your Name" defaultValue="Daniel Meyer" helper="We reply within a few hours" />
          <InputField label="Your Name" placeholder="Enter your name" error helper="This field is required" />
          <InputField label="Your Name" placeholder="Enter your name" disabled helper="We reply within a few hours" />
          <Select label="Service You’re Interested In" placeholder="Select a service" options={["Airport transfer", "Private tour"]} helper="We reply within a few hours" />
          <Select label="Service You’re Interested In" placeholder="Select a service" options={["Airport transfer"]} disabled />
        </Block>
        <Block title="Chips & navigation">
          {(["green", "turquoise", "yellow", "coral", "sand"] as const).map((c) => <Chip key={c} color={c}>Most popular</Chip>)}
          <NavLink href="#">Airport Transfers</NavLink>
          <NavLink href="#" active>Airport Transfers</NavLink>
        </Block>
        <Block title="Trust badge">
          <TrustBadge icon="✓" label="Safe & Reliable" description="Fully insured vehicles" />
        </Block>
        <Block title="Cards">
          <DestinationCard title="Sigiriya" subtitle="Ancient Rock Fortress" meta="2 to 3 days" />
          <DestinationCard image={img(1)} title="Ella" subtitle="Tea hills and train rides" meta="2 to 3 days" />
          <ExperienceCard
            title="Sigiriya"
            subtitle="Ancient Rock Fortress"
            description="Climb the rock fortress with a private guide, then continue to the nearby cave temples."
            tags="Private driver · Guide · Entry tickets"
            meta="2 to 3 days"
            price="€000"
            rating="★ 0.0"
          />
          <ExperienceCard
            image={img(3)}
            title="Tea trail"
            subtitle="Hill country"
            description="A slow walk through tea estates with tasting."
            tags="Guide · Tasting"
            meta="1 day"
            price="€000"
            rating="★ 0.0"
          />
        </Block>
        <SectionHeading
          eyebrow="Top experiences"
          title={<>Discover the best <ScriptWord>of</ScriptWord> Sri Lanka</>}
          subtitle="Hand-picked destinations, planned around you and driven by a local who knows the way."
        />
        <FeatureRow
          image="/images/home/about-sri-lanka/1.jpg"
          eyebrow="Culture and heritage"
          title="Ancient kingdoms, sacred temples and living traditions"
          text="From the rock fortress of Sigiriya to the sacred city of Kandy, Sri Lanka holds thousands of years of history within a few hours of driving."
          cta="Explore More"
        />
        <FeatureRow
          reverse
          image="/images/home/about-sri-lanka/2.jpg"
          eyebrow="Nature"
          title="Beaches, tea hills and wildlife"
          text="Placeholder text for the second row."
        />
        <Gallery
          rows={[
            [1, 2, 3].map(g),
            [4, 5].map(g),
            [6, 7, 8, 9].map(g),
          ]}
        />
        <div className="grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <ReviewCard key={n} text="Our driver was waiting with a sign after a long flight. Spotless van, cold water and great tips." name="Emma, UK" />
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <VehicleCard key={n} image={`/images/home/vehicles/${n}.png`} capacity="Up to 3 guests" name="Economy Sedan" features={["Air conditioning", "2 large bags included", "Free Wi-Fi", "Bottled water"]} />
          ))}
        </div>
        <Block title="Pattern cards">
          <MediaCard image="/images/home/gallery/1.jpg" imageHeight={150} className="w-65" title="CMB → Galle" meta="2 hrs · 140 km">
            <p className="type-body-bold flex items-center gap-2 pt-2 text-text-brand">From €000 <Icon name="arrow-right" size={20} /></p>
          </MediaCard>
          <MediaCard image="/images/home/gallery/4.jpg" imageHeight={180} titleClass="type-h4" title="Cultural Triangle" meta="5 days · From €000" />
          <MediaCard image="/images/home/vehicles/1.png" title="Comfort Sedan" meta="1–3 guests · AC · Wi-Fi" />
          <ValueCard icon="shield-badge" title="Safety first" text="Insured vehicles and careful, licensed drivers." />
          <TeamCard name="Name Surname" role="Founder" />
          <StepCard step={1} title="Choose your service" text="Pick a transfer, tour or chauffeur and tell us your dates." />
          <FaqItem question="Are your prices fixed?" answer="Yes. You get a fixed price before you book, with no hidden extras." />
        </Block>
        <Block title="Stats, rating bars and stepper">
          <div className="bg-bg-brand px-12 py-8"><Stat value="00,000+" label="Happy guests" /></div>
          <RatingBar label="5 stars" percent={62} count="000" />
          <StepperStep step={1} label="Trip" />
          <IconStripItem icon="hiking" label="Adventure" />
        </Block>
        <PageHero
          image="/images/home/hero/1.jpg"
          page="Airport Transfers"
          title="Meet, greet and ride in"
          accent="comfort"
          text="Private pickups from Colombo airport (CMB) to anywhere in Sri Lanka. Fixed prices, flight tracking and a friendly local driver."
          primary="Book a transfer"
          secondary="WhatsApp us"
        />
      </main>
      {(["rolling", "swell", "layered"] as const).map((v) => (
        <section key={v} className="relative flex h-40 flex-col justify-end overflow-hidden bg-bg-brand">
          <Decor className="-left-28 top-0" />
          <Decor kind="leaf" className="right-6 top-6" />
          <WaveDivider variant={v} />
        </section>
      ))}
      <IconStrip
        items={[
          { icon: "vacations", label: "Beaches" },
          { icon: "camera", label: "Wildlife Safaris" },
          { icon: "tea-leaf", label: "Tea Country" },
          { icon: "wat-phra-kaew", label: "Culture and Heritage" },
          { icon: "lotus", label: "Wellness" },
          { icon: "hiking", label: "Adventure" },
        ]}
      />
    </>
  );
}
