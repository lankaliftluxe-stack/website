import Image from "next/image";
import Badge from "./Badge";

// Destination photo with its name and a "from €" price tag underneath.
export default function RouteTile({ image, name, price }: { image: string; name: string; price: string }) {
  return (
    <article className="overflow-clip rounded-[3px] bg-bg-surface">
      <div className="relative h-50 w-full">
        <Image src={image} alt={name} fill sizes="(min-width: 1024px) 370px, 100vw" className="rounded-[3px] object-cover" />
      </div>
      <div className="flex items-center justify-between px-5 py-4">
        <h3 className="type-body-bold text-text-primary">{name}</h3>
        <Badge className="px-3 py-1.5 type-button">{price}</Badge>
      </div>
    </article>
  );
}
