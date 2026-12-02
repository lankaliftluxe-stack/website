import type { HTMLAttributes } from "react";

// White card with a 12px radius and no shadow. Fades up on scroll (AOS); pass data-aos to change or "" to turn off. Base for every pattern card; `bordered` adds the 1px sand stroke.
export default function Card({ bordered = true, className = "", ...props }: HTMLAttributes<HTMLElement> & { bordered?: boolean }) {
  return <article data-aos="fade-up" suppressHydrationWarning className={`overflow-clip rounded-xl bg-bg-surface ${bordered ? "border border-border-default" : ""} ${className}`} {...props} />;
}
