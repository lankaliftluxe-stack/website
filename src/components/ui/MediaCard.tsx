import Image from "next/image";
import type { ReactNode } from "react";
import Card from "./Card";

type Props = {
  image: string;
  imageHeight?: number;
  title: string;
  titleClass?: string;
  meta?: string;
  children?: ReactNode;
  className?: string;
};

// Photo on top, title and a small meta line below. Used for route, tour and vehicle cards.
export default function MediaCard({ image, imageHeight = 160, title, titleClass = "type-h5", meta, children, className = "w-[300px]" }: Props) {
  return (
    <Card className={className}>
      <div className="relative w-full" style={{ height: imageHeight }}>
        <Image src={image} alt={title} fill sizes="300px" className="object-cover" />
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h3 className={titleClass}>{title}</h3>
        {meta && <p className="type-body-small text-text-secondary">{meta}</p>}
        {children}
      </div>
    </Card>
  );
}
