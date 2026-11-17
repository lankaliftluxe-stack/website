import Icon from "./Icon";

type Item = string | { icon: string; label: string };

// Bold lines, each with a check (or its own icon): selling points beside forms and in feature blocks.
export default function CheckList({ items, className = "", iconColor = "var(--color-text-brand)" }: { items: Item[]; className?: string; iconColor?: string }) {
  return (
    <ul className={`flex flex-col gap-5 ${className}`}>
      {items.map((i) => {
        const { icon, label } = typeof i === "string" ? { icon: "check", label: i } : i;
        return (
          <li key={label} className="flex items-center gap-3 type-body-bold">
            <Icon name={icon} size={icon === "check" ? 22 : 24} color={iconColor} />
            {label}
          </li>
        );
      })}
    </ul>
  );
}
