import Image from "next/image";
import Button from "./Button";

type Props = { image: string; capacity: string; name: string; features: string[]; cta?: string };

export default function VehicleCard({ image, capacity, name, features, cta = "Get Quote" }: Props) {
  return (
    <article className="flex flex-col rounded-[3px] bg-bg-surface">
      <div className="relative h-[200px] w-full">
        <Image src={image} alt={name} fill sizes="406px" className="rounded-[3px] object-cover" />
      </div>
      <div className="flex flex-col items-start gap-3 px-6 pb-6 pt-5">
        <span className="rounded-full bg-action-primary px-[10px] py-[3px] type-caption uppercase text-white">{capacity}</span>
        <h3 className="text-[22px] font-bold leading-6">{name}</h3>
        <ul className="flex w-full flex-col gap-1.5 type-body-small text-text-secondary">
          {features.map((f) => <li key={f}>•&nbsp; {f}</li>)}
        </ul>
        <Button size="medium" className="w-full">{cta}</Button>
      </div>
    </article>
  );
}
