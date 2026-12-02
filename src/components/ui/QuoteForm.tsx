import Select from "./Select";
import InputField from "./InputField";
import Button from "./Button";
import BookingLinkForm from "../booking/BookingLinkForm";

// "Get a Free Quote" card. Continues on /booking with the details pre-filled.
export default function QuoteForm({ className = "" }: { className?: string }) {
  return (
    <BookingLinkForm className={`flex flex-col gap-4 bg-bg-surface p-5 text-text-primary sm:p-7 ${className}`}>
      <h2 className="type-h4">Get a Free Quote</h2>
      <Select name="service" label="Service" placeholder="Airport transfer, tour, or event" options={["Airport transfer", "Private tour", "Event transport"]} />
      <InputField name="pickup" label="Pickup location" placeholder="e.g. Bandaranaike Airport (CMB)" />
      {/* compact on phones so "mm/dd/yyyy" and its calendar icon fit in half the form width */}
      <div className="grid grid-cols-2 gap-3.5 [&_input]:max-sm:px-2.5! [&_input]:max-sm:text-sm!">
        <InputField name="date" type="date" label="Date" />
        <InputField name="passengers" type="number" min={1} inputMode="numeric" label="Passengers" placeholder="2" />
      </div>
      <Button type="submit" className="w-full">Request My Quote</Button>
      <p className="type-caption text-text-secondary">Free, no obligation. Prices quoted in EUR.</p>
    </BookingLinkForm>
  );
}
