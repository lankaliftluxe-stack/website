import Link from "next/link";

// Orange heading with a list of cream links (href optional for plain text lines).
export default function FooterColumn({ title, items }: { title: string; items: { label: string; href?: string }[] }) {
  return (
    <div className="flex flex-1 flex-col gap-[14px]">
      <h3 className="type-h5 text-text-highlight">{title}</h3>
      {items.map(({ label, href }) =>
        href ? <Link key={label} href={href} className="type-body opacity-85 hover:opacity-100">{label}</Link> : <p key={label} className="type-body opacity-85">{label}</p>,
      )}
    </div>
  );
}
