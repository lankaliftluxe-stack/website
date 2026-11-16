import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { size?: "large" | "medium" };

export default function ButtonOnDark({ size = "large", className = "", ...props }: Props) {
  const sz = size === "large" ? "px-6 py-4 type-button-large" : "px-5 py-3 type-button";
  return (
    <button
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 border-text-on-brand text-text-on-brand hover:bg-text-on-brand hover:text-white disabled:cursor-not-allowed disabled:opacity-40 ${sz} ${className}`}
      {...props}
    />
  );
}
