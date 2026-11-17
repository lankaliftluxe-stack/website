import Image from "next/image";
import Eyebrow from "./Eyebrow";
import Button from "./Button";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  cta?: string;
  href?: string;
  reverse?: boolean;
};

// Photo + text block ("Why travel to Sri Lanka" rows). `reverse` puts the photo on the right.
export default function FeatureRow({ image, eyebrow, title, text, cta, href, reverse }: Props) {
  return (
    <div className={`flex items-center gap-8 max-lg:flex-col max-lg:items-stretch lg:gap-20 ${reverse ? "flex-row-reverse" : ""}`}>
      <div className="relative h-75 w-155 max-w-full shrink-0 overflow-clip lg:h-100">
        <Image src={image} alt="" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        <Eyebrow color="text-text-highlight-strong">{eyebrow}</Eyebrow>
        <h3 className="text-[26px] font-bold leading-10 text-text-primary">{title}</h3>
        <p className="type-body-large text-text-secondary">{text}</p>
        {cta && <Button variant="accent" href={href}>{cta}</Button>}
      </div>
    </div>
  );
}
