import Image from "next/image";

// Full-bleed photo with a dark fade at the bottom and a white title and caption (destination tiles).
export default function PhotoTile({ image, title, text, className = "h-75" }: { image: string; title: string; text: string; className?: string }) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className={`group relative flex flex-col justify-end gap-1 overflow-hidden rounded-[3px] p-5 text-neutral-white ${className}`}>
      <Image src={image} alt={title} fill sizes="(min-width: 1024px) 310px, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      <div className="absolute inset-0 bg-linear-to-b from-neutral-ink/0 from-35% to-neutral-ink/90" />
      <h3 className="relative type-h4">{title}</h3>
      <p className="relative type-body-small">{text}</p>
    </article>
  );
}
