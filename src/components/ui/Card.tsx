import type { HTMLAttributes } from "react";

// White card with a 3px radius and no shadow. Base for every pattern card; `bordered` adds the 1px mist stroke.
export default function Card({ bordered = true, className = "", ...props }: HTMLAttributes<HTMLElement> & { bordered?: boolean }) {
  return <article className={`overflow-clip rounded-[3px] bg-bg-surface ${bordered ? "border border-neutral-mist" : ""} ${className}`} {...props} />;
}
