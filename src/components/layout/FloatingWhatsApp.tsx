"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "../ui/Icon";
import { site } from "@/lib/site";

// Hue of the first opaque background under a point, or null (cream page).
function hueUnder(x: number, y: number, skip: HTMLElement) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (skip.contains(el)) continue;
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m || (m.length > 3 && +m[3] === 0)) continue;
    const [r, g, b] = m.slice(0, 3).map((v) => +v / 255);
    const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    if (d < 0.08) return null; // white / grey / cream: neutral
    const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return h * 60;
  }
  return null;
}

// Fixed bottom-right chat button. It swaps colour so it never blends in: orange over green sections, green elsewhere
// (cream and orange sections).
export default function FloatingWhatsApp() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [orange, setOrange] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const h = hueUnder(r.left + r.width / 2, r.top + r.height / 2, el);
      setOrange(h !== null && h > 120 && h < 210); // green and dark-green backgrounds
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={site.whatsappUrl}
      className={`type-button fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full py-3.5 pl-5 pr-6 shadow-button transition-colors duration-300 ${
        orange ? "bg-action-accent text-text-on-accent hover:bg-action-accent-hover" : "bg-action-primary text-neutral-white hover:bg-action-primary-hover"
      }`}
    >
      <Icon name="whatsapp" size={26} />
      Chat on WhatsApp
    </a>
  );
}
