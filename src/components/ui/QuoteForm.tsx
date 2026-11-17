import Select from "./Select";
import InputField from "./InputField";
import Button from "./Button";

// "Get a Free Quote" card. Submits as a plain GET to /booking so the booking page can pre-fill from the query.
export default function QuoteForm({ className = "" }: { className?: string }) {
  return (
    <form action="/booking" className={`flex flex-col gap-4 bg-bg-surface p-7 text-text-primary ${className}`}>
      <h2 className="type-h4">Get a Free Quote</h2>
      <Select name="service" label="Service" placeholder="Airport transfer, tour, or event" options={["Airport transfer", "Private tour", "Event transport"]} />
      <InputField name="pickup" label="Pickup location" placeholder="e.g. Bandaranaike Airport (CMB)" />
      <InputField name="details" label="Date and passengers" placeholder="Select date, 2 guests" />
      <Button variant="accent" type="submit" className="w-full">Request My Quote</Button>
      <p className="type-caption text-text-secondary">Free, no obligation. Prices quoted in EUR.</p>
    </form>
  );
}
