"use client";

import { useSelectedLayoutSegment } from "next/navigation";

// The Sanity Studio at /studio fills the screen, so the site's header, footer and widgets stay out.
export default function HideInStudio({ children }: { children: React.ReactNode }) {
  return useSelectedLayoutSegment() === "studio" ? null : children;
}
