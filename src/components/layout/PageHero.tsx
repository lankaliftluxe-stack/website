import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import ButtonOnDark from "../ui/ButtonOnDark";
import { ScriptWord } from "../ui/SectionHeading";

type Props = {
  image: string;
  page: string; // current page name shown in the breadcrumb
  title: string;
  accent: string; // script word after the title
  text: string;
  primary: string;
  secondary?: string;
};

// 440px inner-page hero: photo, 80% green overlay, breadcrumb, title with script word, text and buttons.
export default function PageHero({ image, page, title, accent, text, primary, secondary }: Props) {
  return (
    <section className="relative flex min-h-[440px] flex-col justify-center gap-5 overflow-clip px-5 py-12 text-white lg:px-[72px]">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-bg-brand opacity-80" />
      <div className="relative flex flex-col items-start gap-5">
        <p className="flex items-center gap-2 type-body-small">
          <Link href="/">Home</Link> / <span className="type-body-bold text-action-accent">{page}</span>
        </p>
        <h1 className="type-h1 max-w-[820px]">{title} <span className="script type-script-display text-text-highlight">{accent}</span></h1>
        <p className="type-body-large max-w-[640px]">{text}</p>
        <div className="flex flex-wrap gap-[14px]">
          <Button variant="accent">{primary}</Button>
          {secondary && <ButtonOnDark size="medium" className="h-14 !py-0">{secondary}</ButtonOnDark>}
        </div>
      </div>
    </section>
  );
}
