import Image from "next/image";
import Icon from "./Icon";

type Props = { image?: string; title: string; subtitle: string; meta: string };

export default function DestinationCard({ image, title, subtitle, meta }: Props) {
  return (
    <article className="group flex w-[296px] flex-col overflow-clip bg-bg-surface shadow-card hover:shadow-elevated">
      <div className="relative h-[200px] w-full bg-tropical-sea">
        {image && <Image src={image} alt={title} fill sizes="296px" className="object-cover" />}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h3 className="type-h5">{title}</h3>
        <p className="type-body-small text-text-secondary">{subtitle}</p>
        <div className="flex items-center gap-2">
          <p className="type-caption flex-1 text-text-brand">{meta}</p>
          <span className="relative size-9 shrink-0">
            <Icon name="arrow-button" size={36} className="absolute inset-0 group-hover:hidden" />
            <Icon name="arrow-button-hover" size={36} className="absolute inset-0 hidden group-hover:block" />
          </span>
        </div>
      </div>
    </article>
  );
}
