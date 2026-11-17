"use client";
import { useEffect, useRef, type ReactNode } from "react";

// Sets data-state="idle" on mount and "play" once the block scrolls into view, so children can animate with
// group-data-[state=idle]/play: and group-data-[state=play]/play: classes. Without JS, or with reduced motion,
// no state is set and everything shows in its final place.
export default function PlayOnView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.state = "idle";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.state = "play";
        io.disconnect();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className={`group/play ${className}`}>{children}</div>;
}
