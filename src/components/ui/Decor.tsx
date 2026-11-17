// Decorative shapes from the design, filled with any colour via a CSS mask.
const shapes = {
  frond: { url: "/decor/palm-frond.svg", size: "h-71.5 w-126.5" },
  leaf: { url: "/icons/ui/tea-leaf.svg", size: "size-18" },
  "sprig-left": { url: "/decor/leaf-sprig-left.svg", size: "h-27.5 w-40" }, // 160x110, sits on a section wave
  "sprig-right": { url: "/decor/leaf-sprig-right.svg", size: "h-27.5 w-40" },
  "strip-left": { url: "/decor/strip-leaf-left.svg", size: "h-12.5 w-18" }, // 72x50, top corners of icon strips
  "strip-right": { url: "/decor/strip-leaf-right.svg", size: "h-12.5 w-18" },
};

type Props = {
  kind?: keyof typeof shapes;
  className?: string; // position, e.g. "-left-28 bottom-0"
  size?: string; // Tailwind size classes; defaults per kind
  color?: string; // Tailwind bg-* class used as the fill
  opacity?: number;
};

// Place it inside a `relative overflow-hidden` parent.
export default function Decor({ kind = "frond", className = "", size, color = "bg-bg-brand", opacity = 0.1 }: Props) {
  const { url, size: defaultSize } = shapes[kind];
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute ${color} ${size ?? defaultSize} ${className}`}
      style={{ opacity, mask: `url(${url}) center / contain no-repeat`, WebkitMask: `url(${url}) center / contain no-repeat` }}
    />
  );
}
