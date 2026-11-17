import type { ReactNode } from "react";
import Section from "./Section";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { site } from "@/lib/site";

// Yellow band nudging visitors to WhatsApp: optional chat icon, heading, one line and a green button.
export default function WhatsAppBand({ title, text, icon, next = "page" }: { title: ReactNode; text: string; icon?: boolean; next?: "page" | "brand" }) {
  return (
    <Section tone="accent" next={next} wave={next === "brand" ? "layered" : "rolling"} frond={icon ? "left" : "right"} className="gap-6!">
      {icon && <Icon name="online-chat" size={48} color="var(--color-derived-green-dark)" />}
      <SectionHeading titleClass="text-derived-green-dark [&_.script]:text-neutral-white" title={title} />
      <p className="-mt-2 text-center type-body-large text-derived-green-dark">{text}</p>
      <Button href={site.whatsappUrl}>Chat on WhatsApp</Button>
    </Section>
  );
}
