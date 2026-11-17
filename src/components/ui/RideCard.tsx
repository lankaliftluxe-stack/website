import Image from "next/image";
import Card from "./Card";
import SpecList from "./SpecList";
import Button from "./Button";

type Props = { image: string; name: string; guests: string; bags: string; href?: string };

// Vehicle choice for a transfer: photo, name, guests and bags, full-width "Book <name>" button.
export default function RideCard({ image, name, guests, bags, href = "/booking" }: Props) {
  return (
    <Card className="group flex flex-col transition-shadow hover:shadow-xl">
      <div className="relative h-50 w-full overflow-hidden">
        <Image src={image} alt={name} fill sizes="(min-width: 1024px) 416px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="type-h4">{name}</h3>
        <SpecList items={[{ icon: "person", label: guests }, { icon: "bag", label: bags }]} />
        <Button size="medium" href={href} className="w-full">Book {name}</Button>
      </div>
    </Card>
  );
}
