import Card from "./Card";
import Icon from "./Icon";

// Contact detail: yellow icon circle, small label and the value (a link when `href` is given).
export default function ContactCard({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  return (
    <Card className="flex items-center gap-4 px-6 py-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-action-accent">
        <Icon name={icon} color="var(--color-derived-green-dark)" />
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="type-body-small text-text-secondary">{label}</span>
        {href ? <a href={href} className="type-h5 hover:text-text-brand">{value}</a> : <span className="type-h5">{value}</span>}
      </div>
    </Card>
  );
}
