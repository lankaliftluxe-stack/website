"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Top navigation item; the link for the current page gets the yellow underline.
export default function NavLink({ href, active, children }: { href: string; active?: boolean; children: ReactNode }) {
  const path = usePathname();
  const isActive = active ?? path === href;
  return (
    <Link href={href} className={`group flex flex-col gap-1 px-1 py-2 type-nav ${isActive ? "text-text-brand" : "hover:text-text-brand"}`}>
      <span>{children}</span>
      <span className={`h-0.75 w-full rounded-full ${isActive ? "bg-action-accent" : ""}`} />
    </Link>
  );
}
