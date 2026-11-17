import Icon from "./Icon";

// Yellow tile with a 40px icon and a label (card version of the icon strip item).
export default function IconStripItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="inline-flex flex-col items-center gap-2 rounded-[3px] bg-action-accent px-6 py-4">
      <Icon name={icon} size={40} color="var(--color-derived-green-dark)" />
      <span className="type-body-bold whitespace-nowrap text-derived-green-dark">{label}</span>
    </div>
  );
}
