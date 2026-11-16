import Image from "next/image";

type Props = {
  image?: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string;
  meta: string;
  price: string;
  rating: string;
};

export default function ExperienceCard({ image, title, subtitle, description, tags, meta, price, rating }: Props) {
  return (
    <article className="relative h-[420px] w-[296px] overflow-clip rounded-[3px] bg-tropical-sea text-text-on-brand">
      {image && <Image src={image} alt={title} fill sizes="296px" className="object-cover" />}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_36/0.05)_0%,rgb(10_46_36/0.35)_35%,rgb(10_46_36/0.8)_70%,rgb(10_46_36/0.97)_100%)]" />
      <span className="absolute left-4 top-4 bg-bg-surface px-[10px] py-[6px] type-nav text-text-primary">{rating}</span>
      <div className="absolute left-0 top-[167px] flex w-full flex-col gap-2 p-5">
        <h3 className="type-h4">{title}</h3>
        <p className="type-button text-text-highlight">{subtitle}</p>
        <p className="type-body-small">{description}</p>
        <p className="type-caption">{tags}</p>
        <div className="h-px w-full bg-text-on-brand opacity-30" />
        <div className="flex items-end justify-between">
          <p className="type-caption">{meta}</p>
          <div className="flex flex-col items-end">
            <span className="type-caption">From</span>
            <span className="type-h5 text-brand-sunshine-yellow">{price}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
