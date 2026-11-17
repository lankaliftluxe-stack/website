type Props = { name: string; size?: number; className?: string; color?: string };

// Any single-colour SVG in public/icons/ui (name without ".svg"), size in px.
// Pass `color` (any CSS colour, e.g. "var(--color-derived-green-dark)") to recolour it; otherwise it keeps the exported colour.
export default function Icon({ name, size = 24, className = "", color }: Props) {
  const url = `/icons/ui/${name}.svg`;
  if (color) {
    return (
      <span
        aria-hidden
        className={`inline-block shrink-0 ${className}`}
        style={{ width: size, height: size, backgroundColor: color, mask: `url(${url}) center / contain no-repeat`, WebkitMask: `url(${url}) center / contain no-repeat` }}
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="" width={size} height={size} className={`shrink-0 ${className}`} />;
}
