// Review distribution row: "5 stars", a filled bar and the count. `percent` is the filled share (0-100).
export default function RatingBar({ label, percent, count }: { label: string; percent: number; count: string }) {
  return (
    <div className="flex w-[420px] max-w-full items-center gap-[14px]">
      <span className="type-body-bold w-16">{label}</span>
      <div className="h-3 flex-1 rounded-md bg-neutral-mist">
        <div className="h-3 rounded-md bg-action-accent" style={{ width: `${percent}%` }} />
      </div>
      <span className="type-body-small w-9 text-text-secondary">{count}</span>
    </div>
  );
}
