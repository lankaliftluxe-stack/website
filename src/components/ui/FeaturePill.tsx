import Icon from "./Icon";

// White strip with a green icon and a bold label ("Air conditioning", "Free Wi-Fi"...).
export default function FeaturePill({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-3.5 rounded-[3px] bg-bg-surface px-5 py-4.5 type-body-bold text-text-primary">
      <Icon name={icon} size={28} color="var(--color-text-brand)" />
      {label}
    </div>
  );
}
