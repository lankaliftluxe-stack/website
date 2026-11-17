import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "accent" | "dark" | "outline" | "ghost";
  size?: "large" | "medium";
  href?: string; // renders a link styled as a button
};

const variants = {
  primary: "bg-action-primary text-neutral-white shadow-button hover:bg-action-primary-hover disabled:bg-action-disabled disabled:shadow-none",
  accent: "bg-action-accent text-text-on-accent shadow-button hover:bg-action-accent-hover disabled:bg-action-disabled disabled:shadow-none",
  dark: "bg-derived-green-dark text-neutral-white hover:bg-bg-dark",
  outline: "border-2 border-border-brand text-text-brand hover:bg-bg-muted disabled:border-border-default disabled:bg-transparent disabled:text-text-disabled",
  ghost: "text-text-brand hover:bg-bg-muted disabled:bg-transparent disabled:text-text-disabled",
};

export default function Button({ variant = "primary", size = "large", href, className = "", children, ...props }: Props) {
  const sz = size === "large" ? "px-6 py-4 type-button-large" : "px-5 py-3 type-button";
  const cls = `inline-flex items-center justify-center whitespace-nowrap rounded-full ${sz} ${variants[variant]} disabled:cursor-not-allowed ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}
