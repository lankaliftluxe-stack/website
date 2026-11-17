import type { ReactNode } from "react";
import Section from "./Section";
import Button from "../ui/Button";
import ButtonOnDark from "../ui/ButtonOnDark";
import { site } from "@/lib/site";

type Props = {
  title: ReactNode;
  text: string;
  primary: string;
  primaryHref?: string;
  secondary?: string;
  secondaryHref?: string;
  frond?: "left" | "right";
};

// Closing call to action on inner pages: green band, title, one line of text and two buttons, ending in the footer wave.
export default function PageCta({ title, text, primary, primaryHref = "/booking", secondary = "WhatsApp us", secondaryHref = site.whatsappUrl, frond = "right" }: Props) {
  return (
    <Section tone="brand" next="dark" wave="layered" frond={frond} className="gap-6! text-center lg:pb-30 lg:pt-26">
      <h2 className="type-h2 max-w-205">{title}</h2>
      <p className="type-body-large max-w-160">{text}</p>
      <div className="flex flex-wrap justify-center gap-3.5">
        <Button variant="accent" href={primaryHref}>{primary}</Button>
        {secondary && <ButtonOnDark size="medium" href={secondaryHref} className="h-14 py-0!">{secondary}</ButtonOnDark>}
      </div>
    </Section>
  );
}
