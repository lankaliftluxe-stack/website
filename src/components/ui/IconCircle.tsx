import type { ReactNode } from "react";

const sizes = { sm: "size-8", md: "size-11", lg: "size-14", xl: "size-24" };
const colors = {
  green: "bg-action-primary text-neutral-white",
  turquoise: "bg-bg-accent text-text-on-brand",
  yellow: "bg-action-accent text-derived-green-dark",
  mist: "bg-neutral-mist",
};

// Filled circle holding an icon, a number or any short content.
export default function IconCircle({ size = "md", color = "yellow", children }: { size?: keyof typeof sizes; color?: keyof typeof colors; children: ReactNode }) {
  return (
    <span className={`flex shrink-0 items-center justify-center overflow-clip rounded-full type-body-bold ${sizes[size]} ${colors[color]}`}>{children}</span>
  );
}
