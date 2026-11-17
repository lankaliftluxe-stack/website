import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { size?: "large" | "medium"; href?: string };

export default function ButtonOnDark({ size = "large", href, className = "", children, ...props }: Props) {
  const sz = size === "large" ? "px-6 py-4 type-button-large" : "px-5 py-3 type-button";
  const cls = `inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 border-text-on-brand text-text-on-brand hover:bg-text-on-brand hover:text-text-brand disabled:cursor-not-allowed disabled:opacity-40 ${sz} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...props}>{children}</button>;
}
