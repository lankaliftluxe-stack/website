"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Card from "../ui/Card";
import InputField from "../ui/InputField";
import TextArea from "../ui/TextArea";
import Button from "../ui/Button";
import CheckList from "../ui/CheckList";
import ContactFields from "../ui/ContactFields";
import { fillContact } from "./contactStore";
import { site } from "@/lib/site";

const services = ["Airport transfer", "Private tour", "Event transport", "Chauffeur"];
const vehicles = [
  { name: "Economy Car", guests: "1–3 guests", image: "/images/fleet/grid/1.png" },
  { name: "Comfort Sedan", guests: "1–3 guests", image: "/images/fleet/grid/2.png" },
  { name: "Family Van", guests: "4–7 guests", image: "/images/fleet/grid/3.png" },
];
const perks = ["Free cancellation up to 24h", "Fixed price, no hidden fees", "Meet and greet at arrivals", "Reply within a few hours"];

type Initial = { service?: string; pickup?: string; dropoff?: string; date?: string; time?: string; passengers?: string };

// Booking request: trip details on the left, a live summary on the right. Submitting opens WhatsApp with the
// details filled in. shortcut: no backend and only step 1 of the 4-step design; add an API route and the
// Vehicle / Details / Confirm steps when the client has a booking system.
export function BookingForm({ initial = {} }: { initial?: Initial }) {
  const [service, setService] = useState(services.includes(initial.service ?? "") ? initial.service! : services[0]);
  const [vehicle, setVehicle] = useState(vehicles[1].name);
  const [passengers, setPassengers] = useState(initial.passengers ?? "");
  const [date, setDate] = useState(initial.date ?? "");
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (form.current) fillContact(form.current);
  }, []);

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Booking request",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone")}`,
      `Service: ${service}`,
      `Vehicle: ${vehicle}`,
      `Pickup: ${f.get("pickup") || "-"}`,
      `Drop-off: ${f.get("dropoff") || "-"}`,
      `Date: ${f.get("date") || "-"} ${f.get("time") || ""}`.trim(),
      `Passengers: ${f.get("passengers") || "-"}`,
      `Requests: ${f.get("requests") || "-"}`,
    ];
    window.open(`${site.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  const summary = [
    ["Service", service],
    ["Vehicle", vehicle],
    ["Passengers", passengers || "2 adults"],
    ["Date", date || "—"],
  ];

  return (
    <div className="flex w-full flex-col items-start gap-10 lg:flex-row">
      <Card className="w-full flex-1 p-6 lg:p-10">
        <form ref={form} onSubmit={send} className="flex flex-col gap-5">
          <h2 className="type-h3">Trip details</h2>
          <div role="radiogroup" aria-label="Service" className="grid gap-2 sm:grid-cols-4">
            {services.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={s === service}
                onClick={() => setService(s)}
                className={`h-11 rounded-full border border-action-primary type-body-small transition-colors ${s === service ? "bg-action-primary text-neutral-white" : "bg-bg-surface text-text-brand hover:bg-bg-muted"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField name="pickup" label="Pickup location" icon="pin" placeholder="Airport, hotel or address" defaultValue={initial.pickup} />
            <InputField name="dropoff" label="Drop-off location" icon="pin" placeholder="Hotel or destination" defaultValue={initial.dropoff} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <InputField name="date" label="Date" icon="calendar" placeholder="Select date" value={date} onChange={(e) => setDate(e.target.value)} />
            <InputField name="time" label="Time" icon="clock" placeholder="Select time" defaultValue={initial.time} />
            <InputField name="passengers" label="Passengers" icon="person" placeholder="2 adults" value={passengers} onChange={(e) => setPassengers(e.target.value)} />
          </div>
          <h3 className="type-h5">Your details</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <ContactFields />
          </div>
          <h3 className="type-h5">Choose a vehicle</h3>
          <div role="radiogroup" aria-label="Vehicle" className="grid gap-3.5 sm:grid-cols-3">
            {vehicles.map((v) => (
              <button
                key={v.name}
                type="button"
                role="radio"
                aria-checked={v.name === vehicle}
                onClick={() => setVehicle(v.name)}
                className={`overflow-clip rounded-[3px] bg-bg-surface text-left transition-colors ${v.name === vehicle ? "border-3 border-action-primary" : "border border-neutral-mist hover:border-action-primary"}`}
              >
                <span className="relative block h-27.5 w-full">
                  <Image src={v.image} alt="" fill sizes="220px" className="object-cover" />
                </span>
                <span className="flex flex-col gap-0.5 px-3.5 pb-3.5 pt-3">
                  <span className="type-body-bold">{v.name}</span>
                  <span className="type-body-small text-text-secondary">{v.guests}</span>
                </span>
              </button>
            ))}
          </div>
          <TextArea name="requests" label="Special requests" placeholder="Child seat, extra luggage, flight number" />
          <Button type="submit" className="self-start">Continue</Button>
        </form>
      </Card>

      <aside className="flex w-full flex-col gap-5 lg:w-100 lg:shrink-0">
        <Card className="flex flex-col gap-4 p-7">
          <h2 className="type-h4">Trip summary</h2>
          {summary.map(([k, v]) => (
            <p key={k} className="flex items-start justify-between gap-4">
              <span className="type-body-small text-text-secondary">{k}</span>
              <span className="type-body-bold text-right">{v}</span>
            </p>
          ))}
          <p className="flex items-center justify-between pt-4">
            <span className="type-body-bold">Estimated price</span>
            {/* shortcut: placeholder until the client supplies a price table */}
            <span className="type-h3 text-text-brand">€000</span>
          </p>
        </Card>
        <div className="rounded-[3px] bg-action-accent px-7 py-6 text-derived-green-dark">
          <CheckList items={perks} iconColor="var(--color-derived-green-dark)" className="gap-3.5!" />
        </div>
      </aside>
    </div>
  );
}

// Pre-fills the form from the query string sent by the quote forms on other pages (/booking?service=…&pickup=…).
export default function BookingFormFromQuery() {
  const q = useSearchParams();
  const get = (k: string) => q.get(k) ?? undefined;
  return <BookingForm initial={{ service: get("service"), pickup: get("pickup"), dropoff: get("dropoff"), date: get("date"), time: get("time"), passengers: get("passengers") }} />;
}
