import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Stat from "@/components/ui/Stat";
import ValueCard from "@/components/ui/ValueCard";
import TeamCard from "@/components/ui/TeamCard";
import IconCard from "@/components/ui/IconCard";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet the team behind LankaLiftLuxe and our story.",
};

// shortcut: figures, names and story text are the design's placeholders; replace with the client's real details.
const stats = [
  { value: "00+", label: "Years of experience" },
  { value: "00,000+", label: "Happy guests" },
  { value: "4.9", label: "Average rating" },
  { value: "00+", label: "Destinations" },
];
const values = [
  { icon: "shield-badge", title: "Safety first", text: "Insured vehicles and careful, licensed drivers." },
  { icon: "identity-card", title: "Local expertise", text: "Guides who grew up on the routes we drive." },
  { icon: "tea-leaf", title: "Responsible travel", text: "Respect for nature, wildlife and local communities." },
  { icon: "online-chat", title: "Always available", text: "Real people on WhatsApp whenever you need us." },
];
const team = [
  { name: "Name Surname", role: "Founder" },
  { name: "Name Surname", role: "Head of operations" },
  { name: "Name Surname", role: "Senior driver guide" },
  { name: "Name Surname", role: "Guest support" },
];
const trust = [
  { icon: "identity-card", title: "SLTDA licensed", text: "Reg. No. SLTDA/XXXX/XX" },
  { icon: "shield-badge", title: "Fully insured", text: "Passenger insurance on every trip" },
  { icon: "price-tag", title: "Secure payments", text: "Visa, Mastercard, PayPal, cash" },
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        image="/images/about/hero/1.jpg"
        page="About"
        title="Local experts who"
        accent="care"
        text="We are a Sri Lankan team of drivers, guides and trip planners who treat every guest like family."
        primary="Contact us"
        primaryHref="/contact"
        secondary="WhatsApp us"
      />

      <Section next="brand" frond="left" className="gap-16! lg:flex-row">
        {/* Photo collage: proportions of the 560x480 Figma frame */}
        <div className="w-full lg:flex-1">
        <div className="relative aspect-[560/480] w-full max-w-140">
          <div className="absolute left-0 top-0 h-[91.67%] w-[71.43%]">
            <Image src="/images/about/story/1.jpg" alt="Sri Lankan beach and turquoise sea from above" fill sizes="(min-width: 1024px) 400px, 70vw" className="rounded-[3px] object-cover" />
          </div>
          <div className="absolute left-[57.14%] top-[41.67%] h-[58.33%] w-[42.86%] rounded-[3px] border-8 border-bg-page">
            <Image src="/images/about/story/2.jpg" alt="Ancient temple ruins" fill sizes="240px" className="rounded-[3px] object-cover" />
          </div>
        </div>
        </div>
        <div className="flex flex-1 flex-col items-start gap-5">
          <SectionHeading
            align="left"
            eyebrow="Our story"
            eyebrowClass="text-text-brand"
            title={<>Born in Sri Lanka, <ScriptWord>built</ScriptWord> on trust</>}
            subtitle="LankaLiftLuxe started with a simple idea: visitors deserve a safe, comfortable and honest way to travel around our island."
          />
          <p className="type-body text-text-secondary">
            Today our team of licensed drivers and local guides helps guests with airport transfers, private tours and tailor-made journeys. Story text is placeholder until the client provides the real history.
          </p>
          <Button href="#team">Meet the team</Button>
        </div>
      </Section>

      <Section tone="brand" next="page" wave="layered" frond="right" className="lg:py-22">
        <div className="grid w-full grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => <Stat key={s.label} {...s} />)}
        </div>
      </Section>

      <Section next="accent" wave="layered" frond="left">
        <SectionHeading eyebrow="What we stand for" eyebrowClass="text-text-brand" title={<>Our <ScriptWord>values</ScriptWord></>} />
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => <ValueCard key={v.title} {...v} className="w-full" />)}
        </div>
      </Section>

      <Section tone="accent" next="page" wave="layered" frond="right" id="team">
        <SectionHeading
          eyebrow="Meet the people"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>The <ScriptWord>team</ScriptWord> behind your trip</>}
        />
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => <TeamCard key={m.role} {...m} className="w-full" />)}
        </div>
      </Section>

      <Section next="brand" frond="left">
        <SectionHeading eyebrow="Licensed and insured" eyebrowClass="text-text-brand" title={<>Travel with <ScriptWord>confidence</ScriptWord></>} />
        <div className="grid w-full gap-6 md:grid-cols-3">
          {trust.map((t) => <IconCard key={t.title} {...t} />)}
        </div>
      </Section>

      <PageCta
        title="Let us look after your trip"
        text="Meet the team that will welcome you at the airport."
        primary="Contact us"
        primaryHref="/contact"
        secondaryHref={site.whatsappUrl}
      />
    </main>
  );
}
