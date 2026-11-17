import Image from "next/image";
import Link from "next/link";
import Card from "./Card";
import Icon from "./Icon";

type Props = { image: string; title: string; meta: string; price: string; href?: string };

// Popular route / price card: photo, "CMB → Kandy", time and distance, "From €" price with an arrow.
export default function RouteCard({ image, title, meta, price, href = "/booking" }: Props) {
  return (
    <Card className="group transition-shadow hover:shadow-xl">
      <Link href={href} className="flex flex-col">
        <div className="relative h-37.5 w-full overflow-hidden">
          <Image src={image} alt={title} fill sizes="(min-width: 1024px) 310px, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
        </div>
        <div className="flex flex-col gap-1.5 p-4.5">
          <h3 className="type-h5">{title}</h3>
          <p className="type-body-small text-text-secondary">{meta}</p>
          <p className="flex items-center justify-between type-body-bold text-text-brand">
            {price}
            <Icon name="arrow-right" size={20} color="var(--color-text-brand)" className="transition-transform group-hover:translate-x-1" />
          </p>
        </div>
      </Link>
    </Card>
  );
}
