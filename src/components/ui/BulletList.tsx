// Small grey bullet list used on vehicle and package cards.
export default function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-1.5 type-body-small text-text-secondary ${className}`}>
      {items.map((i) => <li key={i}>•&nbsp; {i}</li>)}
    </ul>
  );
}
