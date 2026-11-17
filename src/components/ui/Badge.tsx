import type { ReactNode } from "react";

const colors = {
  green: "bg-action-primary text-neutral-white",
  yellow: "bg-action-accent text-derived-green-dark",
};

// Small pill for capacity, duration and price tags. Override padding/type with className.
export default function Badge({ color = "yellow", className = "px-3 py-1.5 type-caption uppercase", children }: { color?: keyof typeof colors; className?: string; children: ReactNode }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full ${colors[color]} ${className}`}>{children}</span>;
}
