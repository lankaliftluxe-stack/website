import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import InputField from "@/components/ui/InputField";
import Button from "@/components/ui/Button";
import CheckList from "@/components/ui/CheckList";
import ValueCard from "@/components/ui/ValueCard";
import RouteCard from "@/components/ui/RouteCard";
import RideCard from "@/components/ui/RideCard";
import IconFeature from "@/components/ui/IconFeature";
import FaqItem from "@/components/ui/FaqItem";

export const metadata: Metadata = {
  title: "Airport Transfers",
  description: "Private airport pickups and drop-offs from Colombo airport (CMB) to anywhere in Sri Lanka, at fixed prices.",
};

const perks = [
  "Driver tracks your flight and adjusts the pickup time",
  "Meet and greet with a name board in arrivals",
  "Fixed price, all taxes and tolls included",
  "Free waiting time and bottled water on board",
];
const steps = [
  { icon: "online-chat", title: "1. Request", text: "Send your flight and hotel details through the form or WhatsApp." },
  { icon: "price-tag", title: "2. Confirm", text: "Receive a fixed price and confirmation within minutes." },
  { icon: "airplane", title: "3. Arrive", text: "Your driver meets you in arrivals with a name board." },
];
// shortcut: prices are the design's placeholders until the client confirms rates.
const routes = [
  { title: "CMB → Negombo", meta: "25 min · 10 km" },
  { title: "CMB → Colombo", meta: "45 min · 35 km" },
  { title: "CMB → Galle", meta: "2 hrs · 140 km" },
  { title: "CMB → Bentota", meta: "1.5 hrs · 95 km" },
  { title: "CMB → Kandy", meta: "3 hrs · 115 km" },
  { title: "CMB → Sigiriya", meta: "4 hrs · 170 km" },
  { title: "CMB → Ella", meta: "7 hrs · 250 km" },
  { title: "CMB → Mirissa", meta: "3.5 hrs · 190 km" },
];
const rides = [
  { name: "Sedan", guests: "1 to 3 guests", bags: "2 large bags" },
  { name: "Luxury Van", guests: "1 to 6 guests", bags: "5 large bags" },
  { name: "Mini Coach", guests: "7 to 14 guests", bags: "12 large bags" },
];
const included = [
  { icon: "airplane", title: "Flight tracking", text: "We monitor delays and adjust pickup automatically." },
  { icon: "identity-card", title: "Meet and greet", text: "A licensed driver with a name board in arrivals." },
  { icon: "price-tag", title: "Fixed price", text: "Tolls, taxes and parking included in your quote." },
  { icon: "online-chat", title: "24/7 support", text: "WhatsApp support before, during and after your trip." },
  { icon: "shield-badge", title: "Insured vehicles", text: "Modern, air-conditioned vehicles with full insurance." },
  { icon: "clock", title: "Free waiting time", text: "Up to 60 minutes of free waiting after landing." },
];
// shortcut: only the first answer is in the design; the rest wait for the client's policies.
const pending = "Answer to be confirmed by LankaLiftLuxe.";
const faqs = [
  { question: "What if my flight is delayed?", answer: "We track your flight in real time and adjust the pickup at no extra cost." },
  { question: "How do I pay?", answer: pending },
  { question: "Can I add a stop on the way?", answer: pending },
  { question: "Are child seats available?", answer: pending },
  { question: "What is the cancellation policy?", answer: pending },
];

export default function AirportTransfersPage() {
  return (
    <main>
      <PageHero
        image="/images/airport-transfers/hero/1.jpg"
        page="Airport Transfers"
        title="Meet, greet and ride in"
        accent="comfort"
        text="Private pickups from Colombo airport (CMB) to anywhere in Sri Lanka. Fixed prices, flight tracking and a friendly local driver."
        primary="Book a transfer"
        primaryHref="#get-price"
        secondary="WhatsApp us"
      />

      <Section next="brand" frond="left" className="gap-16! lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col items-start gap-5">
          <SectionHeading
            align="left"
            eyebrow="Fixed price transfers"
            eyebrowClass="text-text-brand"
            title={<>Book your <ScriptWord>airport</ScriptWord> transfer in minutes</>}
            subtitle="Tell us where you are going and get a fixed price. No hidden fees, no surprises, free cancellation up to 24 hours before pickup."
          />
          <CheckList items={perks} />
        </div>
        {/* GET to /booking so the booking page can pick the details up from the query string */}
        <Card id="get-price" className="w-full flex-1 scroll-mt-24 p-6 lg:p-9">
          <form action="/booking" className="flex flex-col gap-4.5">
            <input type="hidden" name="service" value="Airport transfer" />
            <h2 className="type-h4">Get your price</h2>
            <InputField name="pickup" label="Pickup" icon="pin" defaultValue="Bandaranaike Airport (CMB)" />
            <InputField name="dropoff" label="Drop-off" icon="pin" placeholder="Hotel or city" />
            <div className="grid gap-3.5 sm:grid-cols-2">
              <InputField name="date" label="Date" icon="calendar" placeholder="Select date" />
              <InputField name="time" label="Time" icon="clock" placeholder="Select time" />
              <InputField name="passengers" label="Passengers" icon="person" placeholder="2 adults" />
              <InputField name="flight" label="Flight number" icon="airplane" placeholder="e.g. UL 504" />
            </div>
            <Button type="submit" className="w-full">Get my price</Button>
          </form>
        </Card>
      </Section>

      <Section tone="brand" next="page" wave="layered" frond="right">
        <SectionHeading tone="brand" eyebrow="Simple process" title={<>How your <ScriptWord>pickup</ScriptWord> works</>} />
        <div className="grid w-full gap-6 md:grid-cols-3">
          {steps.map((s) => <ValueCard key={s.title} {...s} titleClass="type-h4" className="w-full px-7! py-8! text-text-primary" />)}
        </div>
      </Section>

      <Section next="accent" frond="left">
        <SectionHeading
          eyebrow="Popular routes"
          eyebrowClass="text-text-brand"
          title={<>Fixed <ScriptWord>prices</ScriptWord> from the airport</>}
          subtitle="Prices are per vehicle, not per person. Placeholder prices shown until the client confirms rates."
        />
        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r, i) => <RouteCard key={r.title} {...r} price="From €000" image={`/images/airport-transfers/routes/${i + 1}.jpg`} />)}
        </div>
      </Section>

      <Section tone="accent" next="brand" wave="layered" frond="right">
        <SectionHeading
          eyebrow="Choose your ride"
          eyebrowClass="text-derived-green-dark"
          titleClass="text-derived-green-dark [&_.script]:text-neutral-white"
          title={<>Comfortable <ScriptWord>vehicles</ScriptWord> for every group</>}
        />
        <div className="grid w-full gap-6 md:grid-cols-3">
          {rides.map((r, i) => <RideCard key={r.name} {...r} image={`/images/airport-transfers/vehicles/${i + 1}.png`} />)}
        </div>
      </Section>

      <Section tone="brand" next="page" frond="left">
        <SectionHeading tone="brand" eyebrow="Every transfer includes" title={<>Peace of <ScriptWord>mind</ScriptWord> as standard</>} />
        <div className="grid w-full gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((f) => <IconFeature key={f.title} {...f} />)}
        </div>
      </Section>

      <Section next="brand" wave="layered" frond="right">
        <SectionHeading eyebrow="Good to know" eyebrowClass="text-text-brand" title={<>Transfer <ScriptWord>questions</ScriptWord> answered</>} />
        <div className="w-full">
          {faqs.map((f, i) => <FaqItem key={f.question} variant="line" group="transfer-faq" open={i === 0} {...f} />)}
        </div>
      </Section>

      <PageCta
        title="Ready for a smooth arrival?"
        text="Send us your flight details and get a fixed price in minutes."
        primary="Book a transfer"
        primaryHref="#get-price"
        frond="left"
      />
    </main>
  );
}
