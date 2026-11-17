"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Starts AOS (animate on scroll) for every element with a data-aos attribute. Plays once per element.
// Reduced-motion visitors get no animation (AOS then removes the attributes, so nothing stays hidden).
export default function AosInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);
  return null;
}
