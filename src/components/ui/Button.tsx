import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "accent" | "outline" | "ghost";
  size?: "large" | "medium";
};

const variants = {
  primary: "bg-action-primary text-white shadow-button hover:bg-action-primary-hover disabled:bg-action-disabled disabled:shadow-none",
  accent: "bg-action-accent text-white shadow-button hover:bg-action-accent-hover disabled:bg-action-disabled disabled:shadow-none",
  outline: "border-2 border-border-brand text-text-brand hover:bg-bg-muted disabled:border-border-default disabled:bg-transparent disabled:text-text-disabled",
  ghost: "text-text-brand hover:bg-bg-muted disabled:bg-transparent disabled:text-text-disabled",
};

export default function Button({ variant = "primary", size = "large", className = "", ...props }: Props) {
  const sz = size === "large" ? "px-6 py-4 type-button-large" : "px-5 py-3 type-button";
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full ${sz} ${variants[variant]} disabled:cursor-not-allowed ${className}`}
      {...props}
    />
  );
}
