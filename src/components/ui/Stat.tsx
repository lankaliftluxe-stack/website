// Big yellow figure with a label, for use on a Tropical Green background.
export default function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 whitespace-nowrap">
      <span className="type-h2 text-action-accent">{value}</span>
      <span className="type-body-bold text-neutral-white">{label}</span>
    </div>
  );
}
