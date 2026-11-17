"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Starts AOS (animate on scroll) for every element with a data-aos attribute. Plays once per element.
// Reduced-motion visitors get no animation (AOS then removes the attributes, so nothing stays hidden).
export default function AosInit() {
  useEffect(() => {
    const start = () =>
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        once: true,
        offset: 60,
        disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    // AOS adds classes to the elements, so it must start after React has hydrated them (else a hydration warning).
    // The elements also carry suppressHydrationWarning as a safety net.
    if (document.readyState === "complete") {
      const id = setTimeout(start, 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return null;
}
