import Select from "./Select";
import InputField from "./InputField";
import Button from "./Button";
import BookingLinkForm from "../booking/BookingLinkForm";

// "Get a Free Quote" card. Continues on /booking with the details pre-filled.
export default function QuoteForm({ className = "" }: { className?: string }) {
  return (
    <BookingLinkForm className={`flex flex-col gap-4 bg-bg-surface p-7 text-text-primary ${className}`}>
      <h2 className="type-h4">Get a Free Quote</h2>
      <Select name="service" label="Service" placeholder="Airport transfer, tour, or event" options={["Airport transfer", "Private tour", "Event transport"]} />
      <InputField name="pickup" label="Pickup location" placeholder="e.g. Bandaranaike Airport (CMB)" />
      <div className="grid grid-cols-2 gap-3.5">
        <InputField name="date" type="date" label="Date" />
        <InputField name="passengers" type="number" min={1} inputMode="numeric" label="Passengers" placeholder="2" />
      </div>
      <Button type="submit" className="w-full">Request My Quote</Button>
      <p className="type-caption text-text-secondary">Free, no obligation. Prices quoted in EUR.</p>
    </BookingLinkForm>
  );
}
