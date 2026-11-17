import type { HTMLAttributes } from "react";

// White card with a 3px radius and no shadow. Fades up on scroll (AOS); pass data-aos to change or "" to turn off. Base for every pattern card; `bordered` adds the 1px mist stroke.
export default function Card({ bordered = true, className = "", ...props }: HTMLAttributes<HTMLElement> & { bordered?: boolean }) {
  return <article data-aos="fade-up" suppressHydrationWarning className={`overflow-clip rounded-[3px] bg-bg-surface ${bordered ? "border border-neutral-mist" : ""} ${className}`} {...props} />;
}
