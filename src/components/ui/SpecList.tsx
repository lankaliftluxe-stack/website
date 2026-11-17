import Icon from "./Icon";

// Inline icon + label specs on vehicle cards, e.g. "3 guests · 2 bags · A/C".
export default function SpecList({ items }: { items: { icon: string; label: string }[] }) {
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 type-body-small">
      {items.map((s) => (
        <span key={s.label} className="flex items-center gap-1.5">
          <Icon name={s.icon} size={18} color="var(--color-text-brand)" />
          {s.label}
        </span>
      ))}
    </p>
  );
}
