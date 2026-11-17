import Icon from "./Icon";

// Circled 24px icon with a label, for the orange strip. `icon` is a file name in public/icons/ui.
export default function IconRing({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-derived-green-dark">
        <Icon name={icon} color="var(--color-derived-green-dark)" />
      </span>
      <span className="type-button whitespace-nowrap text-derived-green-dark">{label}</span>
    </div>
  );
}
