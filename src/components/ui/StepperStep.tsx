import IconCircle from "./IconCircle";

// One step of the booking stepper. Put several in a flex row; steps not reached yet are grey.
export default function StepperStep({ step, label, active = true }: { step: number; label: string; active?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <IconCircle size="sm" color={active ? "green" : "mist"}>{step}</IconCircle>
      <span className={`type-body-bold ${active ? "" : "text-text-secondary"}`}>{label}</span>
    </div>
  );
}
