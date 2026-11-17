import Card from "./Card";
import Icon from "./Icon";

type Props = { icon: string; title: string; text: string; circle?: boolean; className?: string };

// Bordered white card with an icon beside an H5 title and a muted line (licence, insurance, seasons...).
// Plain green icon by default; `circle` puts a white icon in a green circle.
export default function IconCard({ icon, title, text, circle, className = "" }: Props) {
  return (
    <Card className={`flex items-center gap-4 ${circle ? "p-5.5" : "p-6"} ${className}`}>
      {circle ? (
        <span className="flex size-13 shrink-0 items-center justify-center rounded-full bg-action-primary">
          <Icon name={icon} size={26} color="var(--color-neutral-white)" />
        </span>
      ) : (
        <Icon name={icon} size={36} color="var(--color-text-brand)" />
      )}
      <div className="flex flex-col gap-1">
        <h3 className="type-h5">{title}</h3>
        <p className={`${circle ? "type-body" : "type-body-small"} text-text-secondary`}>{text}</p>
      </div>
    </Card>
  );
}
