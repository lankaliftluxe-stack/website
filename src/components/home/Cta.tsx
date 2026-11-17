import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import Button from "../ui/Button";
import ButtonOnDark from "../ui/ButtonOnDark";
import { site } from "@/lib/site";

export default function Cta() {
  return (
    <Section sprigs next="dark" wave="swell">
      <div className="flex w-full flex-col items-center gap-8 bg-bg-brand px-6 py-12 lg:px-20 lg:py-18">
        <SectionHeading
          tone="brand"
          eyebrowClass="text-text-on-brand"
          eyebrow="Free quote in a few hours"
          title={<>Ready to plan <ScriptWord>your</ScriptWord> Sri Lanka trip?</>}
          subtitle="Tell us your dates and where you want to go. We will send a personal quote in EUR, with no obligation."
        />
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="accent" href="/booking">Request a Quote</Button>
          <ButtonOnDark href={site.whatsappUrl}>Chat on WhatsApp</ButtonOnDark>
        </div>
      </div>
    </Section>
  );
}
