import type { ReactNode } from "react";

const colors = {
  green: "bg-action-primary text-text-on-brand",
  turquoise: "bg-bg-accent text-text-on-accent",
  yellow: "bg-action-accent text-derived-green-dark",
  coral: "bg-highlight-coral text-derived-green-dark",
  sand: "bg-bg-muted text-text-brand",
};

export default function Chip({ color = "green", children }: { color?: keyof typeof colors; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-2 type-overline ${colors[color]}`}>{children}</span>
  );
}
