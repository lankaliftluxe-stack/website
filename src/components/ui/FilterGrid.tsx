"use client";
import { useState, type ReactNode } from "react";

type Item = { key: string; tags: string[]; node: ReactNode };

// Filter chips above a card grid. The first filter shows everything; the others show items carrying that tag.
export default function FilterGrid({ filters, items, className = "" }: { filters: string[]; items: Item[]; className?: string }) {
  const [active, setActive] = useState(filters[0]);
  const shown = active === filters[0] ? items : items.filter((i) => i.tags.includes(active));
  return (
    <div className="flex w-full flex-col gap-8">
      <div role="group" aria-label="Filter" className="flex flex-wrap gap-2.5">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === active}
            onClick={() => setActive(f)}
            className={`h-10 rounded-full border-[1.5px] px-4.5 type-body-bold transition-colors ${
              f === active ? "border-action-primary bg-action-primary text-neutral-white" : "border-neutral-mist bg-bg-surface text-text-primary hover:border-action-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className={className}>{shown.map((i) => <div key={i.key}>{i.node}</div>)}</div>
    </div>
  );
}
