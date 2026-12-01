"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Card from "../ui/Card";
import InputField from "../ui/InputField";
import TextArea from "../ui/TextArea";
import Button from "../ui/Button";
import CheckList from "../ui/CheckList";
import StepperStep from "../ui/StepperStep";
import ContactFields from "../ui/ContactFields";
import EnquiryForm from "../ui/EnquiryForm";
import { fillContact } from "./contactStore";
import { enquiryText } from "@/lib/enquiry";
import { estimatePrice, services, type Pricing } from "@/lib/estimate";

const steps = ["Trip", "Vehicle", "Details", "Confirm"];
const last = steps.length - 1;
export type VehicleChoice = { name: string; capacity: string; image: string; price: string; guests: number };
type Props = { vehicles: VehicleChoice[]; pricing: Pricing };
const perks = ["Free cancellation up to 24h", "Fixed price, no hidden fees", "Meet and greet at arrivals", "Reply within a few hours"];

type Initial = { service?: string; pickup?: string; dropoff?: string; date?: string; time?: string; passengers?: string; requests?: string };

// 4-step booking request with a live summary on the right. The last step emails the details (see EnquiryForm).
// Every step stays in the page, only hidden, so going back keeps what was typed and the email gets every field.
export function BookingForm({ vehicles, pricing, initial = {} }: Props & { initial?: Initial }) {
  const [service, setService] = useState(services.find((s) => s === initial.service) ?? services[0]);
  const [vehicle, setVehicle] = useState((vehicles[1] ?? vehicles[0])?.name ?? "");
  const [passengers, setPassengers] = useState(String(parseInt(initial.passengers ?? "") || 2));
  const [date, setDate] = useState(initial.date ?? "");
  const [step, setStep] = useState(0);
  const [review, setReview] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const stepper = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (form.current) fillContact(form.current);
  }, []);

  const panel = (n: number) => (n === step ? "flex flex-col gap-5" : "hidden");

  function go(to: number) {
    if (to === last && form.current) setReview(enquiryText(new FormData(form.current)));
    setStep(to);
    // once the new step is visible: show its top and move keyboard / screen reader focus to its heading
    requestAnimationFrame(() => {
      stepper.current?.scrollIntoView();
      form.current?.querySelector<HTMLElement>(`[data-step="${to}"] h2`)?.focus({ preventScroll: true });
    });
  }

  function next() {
    const fields = form.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(`[data-step="${step}"] :is(input, textarea)`) ?? [];
    if ([...fields].every((f) => f.reportValidity())) go(step + 1);
  }

  const chosen = vehicles.find((v) => v.name === vehicle);
  const tooSmall = chosen && Number(passengers) > chosen.guests;
  const estimate = chosen && !tooSmall ? estimatePrice(pricing, service, chosen.price, Number(passengers)) : null;

  const summary = [
    ["Service", service],
    ["Vehicle", vehicle],
    ["Passengers", passengers || "—"],
    ["Date", date || "—"],
  ];

  return (
    <>
    <ol ref={stepper} className="flex scroll-mt-28 flex-wrap justify-center gap-6">
      {steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined}><StepperStep step={i + 1} label={s} active={i <= step} /></li>)}
    </ol>
    <div className="flex w-full flex-col items-start gap-10 lg:flex-row">
      <Card className="w-full flex-1 p-6 lg:p-10">
        <EnquiryForm ref={form} className="flex flex-col gap-5">
          <input type="hidden" name="service" value={service} />
          <input type="hidden" name="vehicle" value={vehicle} />
          <div data-step={0} className={panel(0)}>
            <h2 tabIndex={-1} className="type-h3 outline-none">Trip details</h2>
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
              <InputField name="passengers" type="number" min={1} inputMode="numeric" required label="Passengers" placeholder="2" value={passengers} onChange={(e) => setPassengers(e.target.value)} />
            </div>
          </div>
          <div data-step={1} className={panel(1)}>
            <h2 tabIndex={-1} className="type-h3 outline-none">Choose a vehicle</h2>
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
                    <span className="type-body-small text-text-secondary">{v.capacity}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div data-step={2} className={panel(2)}>
            <h2 tabIndex={-1} className="type-h3 outline-none">Your details</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <ContactFields />
            </div>
            <TextArea name="requests" label="Special requests" placeholder="Child seat, extra luggage, flight number" defaultValue={initial.requests} />
          </div>
          <div data-step={3} className={panel(3)}>
            <h2 tabIndex={-1} className="type-h3 outline-none">Check and send</h2>
            <p className="whitespace-pre-line break-words type-body">{review}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {step > 0 && <Button type="button" variant="outline" onClick={() => go(step - 1)}>Back</Button>}
            {/* separate keys: reusing one button would turn the Continue click into a submit */}
            {step < last
              ? <Button key="next" type="button" onClick={next}>Continue</Button>
              : <Button key="send" type="submit">Send request</Button>}
          </div>
        </EnquiryForm>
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
            <span className="type-h3 text-right text-text-brand">
              {estimate === null ? "On request" : `€${estimate} / ${service === "Airport transfer" ? "trip" : "day"}`}
            </span>
          </p>
          <p role="status" className="type-caption text-text-secondary">
            {tooSmall ? `${chosen.name} takes up to ${chosen.guests} guests. Please choose a larger vehicle.` : "Estimate only. We confirm the final price in our reply."}
          </p>
        </Card>
        <div className="rounded-[3px] bg-action-accent px-7 py-6 text-derived-green-dark">
          <CheckList items={perks} iconColor="var(--color-derived-green-dark)" className="gap-3.5!" />
        </div>
      </aside>
    </div>
    </>
  );
}

// Pre-fills the form from the query string sent by the quote forms on other pages (/booking?service=…&pickup=…).
export default function BookingFormFromQuery(props: Props) {
  const q = useSearchParams();
  const get = (k: string) => q.get(k) ?? undefined;
  // fields only some quote forms have, kept as special requests
  const requests = [["Flight number", get("flight")], ["Interests", get("interests")]].filter(([, v]) => v).map((r) => r.join(": ")).join("\n");
  // key: a new quote starts at step 1 with its own details (Next keeps this page's state between visits)
  return <BookingForm key={q.toString()} {...props} initial={{ service: get("service"), pickup: get("pickup"), dropoff: get("dropoff"), date: get("date") ?? get("dates"), time: get("time"), passengers: get("passengers"), requests }} />;
}
