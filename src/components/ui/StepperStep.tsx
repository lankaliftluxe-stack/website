import IconCircle from "./IconCircle";

// One step of the booking stepper. Put several in a flex row.
export default function StepperStep({ step, label }: { step: number; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <IconCircle size="sm" color="green">{step}</IconCircle>
      <span className="type-body-bold">{label}</span>
    </div>
  );
}
