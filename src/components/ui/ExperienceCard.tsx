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
  className?: string; // width, e.g. "w-full" inside a grid (default 296px)
};

export default function ExperienceCard({ image, title, subtitle, description, tags, meta, price, rating, className = "w-74" }: Props) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className={`group relative h-105 overflow-clip rounded-[3px] bg-tropical-sea text-text-on-brand transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}>
      {image && <Image src={image} alt={title} fill sizes="(min-width: 1024px) 296px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />}
      <div className="absolute inset-0 bg-card-overlay" />
      <span className="absolute left-4 top-4 bg-bg-surface px-2.5 py-1.5 type-nav text-text-primary">{rating}</span>
      <div className="absolute inset-x-0 top-41.75 flex flex-col gap-2 p-5">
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
