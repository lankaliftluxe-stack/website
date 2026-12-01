import Icon from "./Icon";

// Circled 24px icon with a label, for the orange strip. `icon` is a file name in public/icons/ui.
export default function IconRing({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3.5 sm:text-left">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-derived-green-dark">
        <Icon name={icon} color="var(--color-derived-green-dark)" />
      </span>
      <span className="type-button sm:whitespace-nowrap text-text-on-accent">{label}</span>
    </div>
  );
}
