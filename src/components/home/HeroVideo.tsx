"use client";
import { useEffect, useRef } from "react";

// Hero background video. The 6 MB file is NOT requested until the page has fully loaded, and never on phones,
// reduced-motion or data-saver visitors, so the photo underneath stays the fast first paint (LCP) there.
export default function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(min-width: 768px)").matches ||
      nav.connection?.saveData;
    if (skip) return;
    const start = () => {
      video.src = src;
      video.play().catch(() => {}); // autoplay can be blocked; the photo stays visible then
    };
    if (document.readyState === "complete") start();
    else {
      window.addEventListener("load", start, { once: true });
      return () => window.removeEventListener("load", start);
    }
  }, [src]);

  return <video ref={ref} muted loop playsInline preload="none" aria-hidden className="absolute inset-0 size-full object-cover" />;
}
