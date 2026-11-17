import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import ServiceCard from "../ui/ServiceCard";
import RouteTile from "../ui/RouteTile";
import Button from "../ui/Button";
import { site } from "@/lib/site";

const img = (n: number) => `/images/home/airport-transfers/${n}.jpg`;
const services = [
  { title: "Airport Pickup", text: "Your driver tracks your flight and waits at arrivals with a name board." },
  { title: "Airport Drop-off", text: "On-time pickup from your hotel or villa, so you reach CMB with time to spare." },
  { title: "Meet & Greet", text: "A personal welcome at arrivals and help with your luggage to the car." },
];
const routes = [
  { name: "Negombo", price: "from €15" },
  { name: "Kandy", price: "from €65" },
  { name: "Galle", price: "from €75" },
  { name: "Ella", price: "from €130" },
];

export default function AirportTransfers() {
  return (
    <Section tone="brand" sprigs next="page" wave="swell" frond="left">
      <SectionHeading
        tone="brand"
        eyebrowClass="text-text-on-brand"
        eyebrow="Airport transfers"
        title={<>Airport transfers <ScriptWord>without</ScriptWord> the stress</>}
        subtitle="Pickup, drop-off and meet & greet at Bandaranaike International Airport (CMB), any time of day or night."
      />
      <div className="grid w-full gap-10 lg:grid-cols-[480px_1fr]">
        <div className="flex flex-col gap-4">
          {services.map((s, i) => <ServiceCard key={s.title} {...s} image={img(i + 1)} />)}
          <div className="flex flex-wrap gap-4">
            <Button variant="accent" href="/airport-transfers">Book a Transfer</Button>
            <Button variant="dark" href={site.whatsappUrl}>Chat on WhatsApp</Button>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {routes.map((r, i) => <RouteTile key={r.name} {...r} image={img(i + 4)} />)}
        </div>
      </div>
    </Section>
  );
}
