// Any SVG in public/icons/ui, by file name without ".svg". Size in px (icons are square).
export default function Icon({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/icons/ui/${name}.svg`} alt="" width={size} height={size} className={`shrink-0 ${className}`} />
  );
}
