import Image from "next/image";
import Badge from "./Badge";

// Destination photo with its name and a "from €" price tag underneath.
export default function RouteTile({ image, name, price }: { image: string; name: string; price: string }) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className="group overflow-clip rounded-[3px] bg-bg-surface transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative h-50 w-full overflow-hidden rounded-[3px]">
        <Image src={image} alt={name} fill sizes="(min-width: 1024px) 370px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex items-center justify-between px-5 py-4">
        <h3 className="type-body-bold text-text-primary">{name}</h3>
        <Badge className="px-3 py-1.5 type-button">{price}</Badge>
      </div>
    </article>
  );
}
