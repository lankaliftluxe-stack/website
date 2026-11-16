import type { ReactNode } from "react";

// Small orange uppercase label used above headings.
export default function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`type-overline text-text-highlight ${className}`}>{children}</p>;
}
