import Image from "next/image";
import type { ReactNode } from "react";
import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";

type Props = {
  image: string;
  imageClass?: string; // photo height
  duration: string; // yellow tag: duration, or "best for" on vehicles
  title: string;
  text?: string;
  children?: ReactNode; // extra line under the title, e.g. a SpecList
  price: string;
  href?: string;
  cta?: string;
};

// Tour, experience or vehicle card: photo, yellow tag, title, short text or specs, "From" price and a button.
export default function TourCard({ image, imageClass = "h-52.5", duration, title, text, children, price, href = "/booking", cta = "View tour" }: Props) {
  return (
    <Card className="group flex h-full flex-col transition-shadow hover:shadow-xl">
      <div className={`relative w-full shrink-0 overflow-hidden ${imageClass}`}>
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 416px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-1 flex-col items-start gap-3 p-6">
        <Badge className="px-3 py-1 type-caption">{duration}</Badge>
        <h3 className="type-h4">{title}</h3>
        {text && <p className="type-body text-text-secondary">{text}</p>}
        {children}
        <div className="mt-auto flex w-full items-center justify-between gap-3">
          <p className="flex flex-col">
            <span className="type-caption text-text-secondary">From</span>
            <span className="type-body-bold text-text-brand">{price}</span>
          </p>
          <Button size="medium" href={href}>{cta}</Button>
        </div>
      </div>
    </Card>
  );
}
