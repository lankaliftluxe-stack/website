import Image from "next/image";
import Eyebrow from "./Eyebrow";
import Button from "./Button";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  cta?: string;
  reverse?: boolean;
};

// Photo + text block ("Why travel to Sri Lanka" rows). `reverse` puts the photo on the right.
export default function FeatureRow({ image, eyebrow, title, text, cta, reverse }: Props) {
  return (
    <div className={`flex items-center gap-20 max-lg:flex-col ${reverse ? "flex-row-reverse" : ""}`}>
      <div className="relative h-[400px] w-[620px] max-w-full shrink-0 overflow-clip">
        <Image src={image} alt="" fill sizes="620px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="text-[26px] font-bold leading-10 text-text-primary">{title}</h3>
        <p className="type-body-large text-text-secondary">{text}</p>
        {cta && <Button variant="accent">{cta}</Button>}
      </div>
    </div>
  );
}
