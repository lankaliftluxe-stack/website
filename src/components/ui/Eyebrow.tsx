import type { ReactNode } from "react";

// Small uppercase label used above headings. Orange by default; pass `color` (a text-* class) to change it.
export default function Eyebrow({ children, color = "text-text-highlight", className = "" }: { children: ReactNode; color?: string; className?: string }) {
  return <p className={`type-overline ${color} ${className}`}>{children}</p>;
}
