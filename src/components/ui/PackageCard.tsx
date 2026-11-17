import Image from "next/image";
import Button from "./Button";
import Badge from "./Badge";
import BulletList from "./BulletList";

type Props = { image: string; duration: string; title: string; route: string; highlights: string[]; price: string; href?: string };

// Tour package: photo with duration badge, route, highlights and a "From" price with a button.
export default function PackageCard({ image, duration, title, route, highlights, price, href = "/private-tours" }: Props) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className="group flex flex-col overflow-clip rounded-[3px] border border-border-default bg-bg-surface transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative h-55 w-full overflow-hidden">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 302px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
        <Badge className="absolute left-4 top-4 px-3 py-1.5 type-caption uppercase">{duration}</Badge>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="type-title">{title}</h3>
        <p className="type-body-small text-text-brand">{route}</p>
        <BulletList items={highlights} className="flex-1" />
        <div className="h-px w-full bg-border-default" />
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="type-caption text-text-secondary">From</span>
            <span className="type-h5 text-text-brand">{price}</span>
          </div>
          <Button size="medium" variant="accent" href={href}>View Tour</Button>
        </div>
      </div>
    </article>
  );
}
