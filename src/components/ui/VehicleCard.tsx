import Image from "next/image";
import Button from "./Button";
import Badge from "./Badge";
import BulletList from "./BulletList";

type Props = { image: string; capacity: string; name: string; features: string[]; badge?: "green" | "yellow"; cta?: string; href?: string };

export default function VehicleCard({ image, capacity, name, features, badge = "green", cta = "Get Quote", href = "/booking" }: Props) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className="group flex flex-col rounded-[3px] bg-bg-surface transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative h-50 w-full overflow-hidden rounded-[3px]">
        <Image src={image} alt={name} fill sizes="(min-width: 1024px) 406px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-col items-start gap-3 px-6 pb-6 pt-5">
        <Badge color={badge} className="px-2.5 py-0.75 type-caption uppercase">{capacity}</Badge>
        <h3 className="type-title">{name}</h3>
        <BulletList items={features} className="w-full" />
        <Button size="medium" href={href} className="w-full">{cta}</Button>
      </div>
    </article>
  );
}
