import type { HTMLAttributes } from "react";

// White card with a 1px mist border and 3px radius, no shadow. Base for every pattern card.
export default function Card({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <article className={`overflow-clip rounded-[3px] border border-neutral-mist bg-bg-surface ${className}`} {...props} />;
}
