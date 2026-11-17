import Card from "./Card";
import IconCircle from "./IconCircle";
import Icon from "./Icon";

export default function ValueCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <Card className="flex w-65 flex-col gap-3.5 px-6 py-7">
      <IconCircle size="lg"><Icon name={icon} size={28} color="var(--color-derived-green-dark)" /></IconCircle>
      <h3 className="type-h5">{title}</h3>
      <p className="type-body text-text-secondary">{text}</p>
    </Card>
  );
}
