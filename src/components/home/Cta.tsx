import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import Button from "../ui/Button";
import { site } from "@/lib/site";

export default function Cta() {
  return (
    <Section sprigs next="dark" wave="swell">
      <div className="flex w-full flex-col items-center gap-8">
        <div className="[&_p]:text-text-brand">
          <SectionHeading
            eyebrowClass="text-text-brand"
            titleClass="text-text-brand"
            eyebrow="Free quote in a few hours"
            title={<>Ready to plan <ScriptWord>your</ScriptWord> Sri Lanka trip?</>}
            subtitle="Tell us your dates and where you want to go. We will send a personal quote in EUR, with no obligation."
          />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="accent" href="/booking">Request a Quote</Button>
          <Button variant="outline" href={site.whatsappUrl}>Chat on WhatsApp</Button>
        </div>
      </div>
    </Section>
  );
}
