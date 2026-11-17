"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

// Scroll-snap carousel: swipe/scroll, arrow buttons and dot pagination. 1 item per view on mobile, 3 from md.
export default function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  // One page = the items visible at once; derived from the real layout so it follows the breakpoint.
  const measure = useCallback(() => {
    const el = track.current;
    if (!el || el.children.length < 2) return null;
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    const gap = step - (el.children[0] as HTMLElement).offsetWidth;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    return { step, perView };
  }, []);

  const update = useCallback(() => {
    const el = track.current;
    const m = measure();
    if (!el || !m) return;
    const total = Math.ceil(el.children.length / m.perView);
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / (m.step * m.perView))));
  }, [measure]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (p: number) => {
    const m = measure();
    if (m) track.current?.scrollTo({ left: p * m.perView * m.step, behavior: "smooth" });
  };

  const arrow = "flex size-12 items-center justify-center rounded-full bg-action-accent type-h5 text-derived-green-dark transition-opacity disabled:opacity-40";

  return (
    <div className="flex w-full flex-col items-center gap-8" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        onScroll={update}
        className="flex w-full snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div className="flex w-full shrink-0 snap-start md:w-[calc((100%-4rem)/3)]">{child}</div>
        ))}
      </div>
      <div className="flex items-center gap-6">
        <button type="button" aria-label="Previous reviews" disabled={page === 0} onClick={() => goTo(page - 1)} className={arrow}>←</button>
        <div className="flex">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to page ${i + 1}`}
              aria-current={i === page}
              onClick={() => goTo(i)}
              className="group flex size-6 items-center justify-center"
            >
              <span className={`size-3 rounded-full ${i === page ? "bg-action-accent" : "bg-derived-sand-dark"}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next reviews" disabled={page === pages - 1} onClick={() => goTo(page + 1)} className={arrow}>→</button>
      </div>
    </div>
  );
}
