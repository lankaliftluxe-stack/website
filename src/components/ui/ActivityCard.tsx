import Image from "next/image";
import Card from "./Card";
import Icon from "./Icon";

type Props = { image: string; icon: string; title: string; text: string; duration: string; price: string };

// Experience card: photo, yellow icon circle beside the title, short text, duration and "From" price.
export default function ActivityCard({ image, icon, title, text, duration, price }: Props) {
  return (
    <Card className="group flex h-full flex-col transition-shadow hover:shadow-xl">
      <div className="relative h-55 w-full shrink-0 overflow-hidden">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 416px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-action-accent">
            <Icon name={icon} color="var(--color-derived-green-dark)" />
          </span>
          <h3 className="type-h4">{title}</h3>
        </div>
        <p className="type-body text-text-secondary">{text}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="flex items-center gap-1.5 type-body-small">
            <Icon name="clock" size={18} color="var(--color-text-brand)" />
            {duration}
          </span>
          <span className="type-body-bold text-text-brand">{price}</span>
        </div>
      </div>
    </Card>
  );
}
