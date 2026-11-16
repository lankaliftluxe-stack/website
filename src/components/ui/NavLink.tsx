import Link from "next/link";
import type { ReactNode } from "react";

export default function NavLink({ href, active, children }: { href: string; active?: boolean; children: ReactNode }) {
  return (
    <Link href={href} className={`group flex flex-col gap-1 px-1 py-2 type-nav ${active ? "text-text-brand" : "hover:text-text-brand"}`}>
      <span>{children}</span>
      <span className={`h-[3px] w-full rounded-full ${active ? "bg-action-accent" : ""}`} />
    </Link>
  );
}
