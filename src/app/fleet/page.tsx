import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import FilterGrid from "@/components/ui/FilterGrid";
import TourCard from "@/components/ui/TourCard";
import SpecList from "@/components/ui/SpecList";
import FeaturePill from "@/components/ui/FeaturePill";
import CheckList from "@/components/ui/CheckList";

export const metadata: Metadata = {
  title: "Our Fleet",
  description: "Clean, air-conditioned sedans, vans, mini coaches and SUVs driven by licensed local chauffeurs.",
};

const filters = ["All", "Cars", "Vans", "Buses", "SUV"];
// shortcut: prices are the design's placeholders until the client confirms rates.
const vehicles = [
  { name: "Economy Sedan", bestFor: "Best for couples", guests: 3, bags: 2, type: "Cars" },
  { name: "Executive Sedan", bestFor: "Business travel", guests: 3, bags: 2, type: "Cars" },
  { name: "Luxury Van", bestFor: "Families and groups", guests: 6, bags: 5, type: "Vans" },
  { name: "Premium Van", bestFor: "VIP transfers", guests: 7, bags: 6, type: "Vans" },
  { name: "Mini Coach", bestFor: "Large groups", guests: 14, bags: 12, type: "Buses" },
  { name: "SUV Adventure", bestFor: "Off-road trips", guests: 4, bags: 4, type: "SUV" },
];
const features = [
  { icon: "snowflake", label: "Air conditioning" },
  { icon: "wifi", label: "Free Wi-Fi" },
  { icon: "beach", label: "Bottled water" },
  { icon: "identity-card", label: "Licensed driver" },
  { icon: "shield-badge", label: "Full insurance" },
  { icon: "clock", label: "Free waiting time" },
];

export default function FleetPage() {
  return (
    <main>
      <PageHero
        image="/images/fleet/hero/1.png"
        page="Fleet"
        title="Our fleet, your"
        accent="comfort"
        text="Clean, air-conditioned vehicles driven by licensed local chauffeurs. From sedans to mini coaches."
        primary="Request a quote"
        secondary="WhatsApp us"
      />

      <Section next="brand" frond="left">
        <SectionHeading eyebrow="Choose your vehicle" eyebrowClass="text-text-brand" title={<>Rides for <ScriptWord>every</ScriptWord> group</>} />
        <FilterGrid
          filters={filters}
          className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3"
          items={vehicles.map((v, i) => ({
            key: v.name,
            tags: [v.type],
            node: (
              <TourCard image={`/images/fleet/grid/${i + 1}.png`} imageClass="h-55" duration={v.bestFor} title={v.name} price="€000 / day" cta="Get quote">
                <SpecList items={[{ icon: "person", label: `${v.guests} guests` }, { icon: "bag", label: `${v.bags} bags` }, { icon: "snowflake", label: "A/C" }]} />
              </TourCard>
            ),
          }))}
        />
      </Section>

      <Section tone="brand" next="accent" wave="layered" frond="right">
        <SectionHeading tone="brand" eyebrow="At a glance" title={<>Compare <ScriptWord>vehicles</ScriptWord></>} />
        <div className="w-full overflow-x-auto rounded-[3px] border border-neutral-mist bg-bg-surface">
          <table className="w-full min-w-160 table-fixed text-left type-body text-text-primary">
            <thead className="bg-action-accent type-body-bold text-derived-green-dark">
              <tr>
                {["Vehicle", "Guests", "Bags", "Best for", "From"].map((h) => <th key={h} scope="col" className="px-6 py-4">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.name} className="border-t border-neutral-mist">
                  <th scope="row" className="px-6 py-4 type-body-bold">{v.name}</th>
                  <td className="px-6 py-4">{v.guests}</td>
                  <td className="px-6 py-4">{v.bags}</td>
                  <td className="px-6 py-4">{v.bestFor}</td>
                  <td className="px-6 py-4">€000</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="accent" next="page" frond="left">
        <SectionHeading
          eyebrow="On every ride"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>Standard <ScriptWord>comfort</ScriptWord></>}
        />
        <div className="grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => <FeaturePill key={f.label} {...f} />)}
        </div>
      </Section>

      <Section next="brand" wave="layered" frond="right" className="gap-16! lg:flex-row">
        <div className="relative aspect-[616/380] w-full lg:flex-1">
          <Image src="/images/fleet/safety/1.png" alt="Black van on a tea country road" fill sizes="(min-width: 1024px) 616px, 100vw" className="rounded-[3px] object-cover" />
        </div>
        <div className="flex flex-col items-start gap-5 lg:flex-1">
          <SectionHeading
            align="left"
            eyebrow="Safety first"
            eyebrowClass="text-text-brand"
            title={<>Maintained <ScriptWord>daily</ScriptWord> for your safety</>}
            subtitle="Every vehicle is serviced regularly, cleaned before each trip and driven by a licensed, insured chauffeur."
          />
          <CheckList items={["Regular servicing and inspection", "Child seats on request", "GPS tracked trips", "Fully insured passengers"]} className="gap-4!" />
        </div>
      </Section>

      <PageCta
        title="Find the right vehicle for your trip"
        text="Tell us your group size and route and we will recommend the best option."
        primary="Request a quote"
        frond="left"
      />
    </main>
  );
}
