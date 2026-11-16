import IconRing from "./IconRing";

// Orange band of icon + label items (experience ideas / services strip).
export default function IconStrip({ items }: { items: { icon: string; label: string }[] }) {
  return (
    <div className="bg-action-accent">
      <div className="container-page flex flex-wrap items-center justify-between gap-6 py-10">
        {items.map((i) => <IconRing key={i.label} {...i} />)}
      </div>
    </div>
  );
}
