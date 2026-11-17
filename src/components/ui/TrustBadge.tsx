import type { ReactNode } from "react";
import IconCircle from "./IconCircle";

export default function TrustBadge({ icon, label, description }: { icon?: ReactNode; label: string; description?: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-[3px] border-[1.5px] border-border-default bg-bg-surface px-4 py-3 text-text-primary">
      <IconCircle color="turquoise">{icon}</IconCircle>
      <span className="flex flex-col whitespace-nowrap">
        <span className="type-body-bold">{label}</span>
        {description && <span className="type-caption text-text-secondary">{description}</span>}
      </span>
    </div>
  );
}
