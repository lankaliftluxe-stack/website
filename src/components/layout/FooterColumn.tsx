import Link from "next/link";

// Orange heading with a list of cream links (href optional for plain text lines).
export default function FooterColumn({ title, items, className = "" }: { title: string; items: { label: string; href?: string }[]; className?: string }) {
  return (
    <div className={`flex flex-1 flex-col gap-2.5 lg:gap-3.5 ${className}`}>
      <h3 className="type-body-bold text-text-highlight lg:type-h5">{title}</h3>
      {items.map(({ label, href }) =>
        href ? (
          <Link key={label} href={href} className="type-body-small opacity-85 hover:opacity-100 lg:type-body">{label}</Link>
        ) : (
          <p key={label} className="type-body-small opacity-85 lg:type-body">{label}</p>
        ),
      )}
    </div>
  );
}
