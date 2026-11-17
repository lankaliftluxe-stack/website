import Card from "./Card";
import IconCircle from "./IconCircle";
import Icon from "./Icon";

export default function ValueCard({ icon, title, text, className = "w-65", titleClass = "type-h5" }: { icon: string; title: string; text: string; className?: string; titleClass?: string }) {
  return (
    <Card className={`flex flex-col gap-3.5 px-6 py-7 ${className}`}>
      <IconCircle size="lg"><Icon name={icon} size={28} color="var(--color-derived-green-dark)" /></IconCircle>
      <h3 className={titleClass}>{title}</h3>
      <p className="type-body text-text-secondary">{text}</p>
    </Card>
  );
}
