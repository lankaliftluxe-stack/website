import Image from "next/image";
import Link from "next/link";
import Button from "../ui/Button";
import ButtonOnDark from "../ui/ButtonOnDark";
import { ScriptWord } from "../ui/SectionHeading";
import { site } from "@/lib/site";

type Props = {
  image: string;
  page: string; // current page name shown in the breadcrumb
  title: string;
  accent: string; // script word after the title
  text: string;
  primary?: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
};

// 440px inner-page hero: photo with lowered contrast under a 45% black shade, breadcrumb, title with script word, text and buttons.
export default function PageHero({ image, page, title, accent, text, primary, primaryHref = "/booking", secondary, secondaryHref = site.whatsappUrl }: Props) {
  return (
    <section className="relative flex min-h-110 flex-col justify-center gap-5 overflow-clip px-5 py-12 text-neutral-white lg:px-18">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover contrast-75" />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative flex flex-col items-start gap-5">
        <p className="flex items-center gap-2 type-body-small">
          <Link href="/">Home</Link> / <span className="type-body-bold text-action-accent">{page}</span>
        </p>
        <h1 className="type-h1 max-w-205">{title} <ScriptWord size="display">{accent}</ScriptWord></h1>
        <p className="type-body-large max-w-160">{text}</p>
        {primary && <div className="grid w-full grid-cols-2 gap-3 *:only:col-span-2 sm:flex sm:w-auto sm:items-start sm:gap-3.5">
          <Button variant="accent" href={primaryHref} className="px-3! sm:px-6!">{primary}</Button>
          {secondary && <ButtonOnDark size="medium" href={secondaryHref} className="h-14 px-3! py-0! sm:px-5!">{secondary}</ButtonOnDark>}
        </div>}
      </div>
    </section>
  );
}
