"use client";
import { useEffect } from "react";

// When the mouse moves, sets data-breeze on <html> for one sway cycle so `.leaf-sway` elements shake a little
// (see globals.css). Not restarted mid-sway, so the leaves always settle back smoothly.
export default function LeafBreeze() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let timer = 0;
    const onMove = () => {
      if (timer) return;
      root.dataset.breeze = "";
      timer = window.setTimeout(() => {
        delete root.dataset.breeze;
        timer = 0;
      }, 1200); // a bit longer than the 1s sway, so it finishes before the next one can start
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(timer);
      delete root.dataset.breeze;
    };
  }, []);
  return null;
}
