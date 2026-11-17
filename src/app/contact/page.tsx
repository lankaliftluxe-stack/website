import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import PageCta from "@/components/layout/PageCta";
import Section from "@/components/layout/Section";
import WhatsAppBand from "@/components/layout/WhatsAppBand";
import SectionHeading, { ScriptWord } from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import InputField from "@/components/ui/InputField";
import Select from "@/components/ui/Select";
import TextArea from "@/components/ui/TextArea";
import Button from "@/components/ui/Button";
import ContactCard from "@/components/ui/ContactCard";
import FaqItem from "@/components/ui/FaqItem";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Message LankaLiftLuxe any time. A real person from our Sri Lankan team replies within a few hours.",
};

const details = [
  { icon: "phone", label: "Phone / WhatsApp", value: site.phone, href: site.whatsappUrl },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "clock", label: "Opening hours", value: "Daily, 24 hours" },
  { icon: "pin", label: "Office", value: "Colombo, Sri Lanka" },
];
// shortcut: answers are not in the design; replace with the client's policies.
const pending = "Answer to be confirmed by LankaLiftLuxe.";
const faqs = ["How fast do you reply?", "Can I change or cancel a booking?", "Do you accept card payments?", "Do you offer 24/7 airport pickup?"];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        image="/images/contact/hero/1.jpg"
        page="Contact"
        title="Let's plan your"
        accent="journey"
        text="Message us any time. A real person from our Sri Lankan team replies quickly, usually within a few hours."
        primary="WhatsApp us"
        primaryHref={site.whatsappUrl}
        secondary="Call now"
        secondaryHref={`tel:${site.phone.replace(/\s/g, "")}`}
      />

      <Section next="brand" frond="left" className="gap-12! lg:flex-row lg:items-start">
        <Card className="w-full flex-1 p-6 lg:p-10">
          {/* shortcut: no backend yet, so the form opens the visitor's email app; add an API route or form service before launch */}
          <form action={`mailto:${site.email}`} method="post" encType="text/plain" className="flex flex-col gap-5">
            <h2 className="type-h3">Send us a message</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <InputField name="name" label="Full name" placeholder="Your name" autoComplete="name" required />
              <InputField name="email" type="email" label="Email" placeholder="you@example.com" autoComplete="email" required />
              <InputField name="phone" type="tel" label="WhatsApp / phone" placeholder="+00 000 000 000" autoComplete="tel" />
              <Select name="topic" label="Topic" placeholder="Airport transfer" options={["Airport transfer", "Private tour", "Chauffeur", "Other"]} />
            </div>
            <TextArea name="message" label="Message" placeholder="Tell us about your trip, dates and number of guests" required />
            <Button type="submit" className="self-start">Send message</Button>
          </form>
        </Card>
        <div className="flex w-full flex-col gap-5 lg:w-110 lg:shrink-0">
          {details.map((d) => <ContactCard key={d.label} {...d} />)}
        </div>
      </Section>

      <Section tone="brand" next="accent" wave="layered" frond="right">
        <SectionHeading tone="brand" eyebrow="Find us" title={<>Our <ScriptWord>office</ScriptWord> in Colombo</>} />
        {/* shortcut: placeholder from the design; swap in the Google Maps embed once the office address is final */}
        <div className="flex h-75 w-full flex-col items-center justify-center gap-2.5 rounded-[3px] bg-bg-surface lg:h-95">
          <Icon name="pin" size={48} color="var(--color-text-brand)" />
          <p className="type-body-bold text-text-secondary">Map placeholder (Google Maps embed)</p>
        </div>
      </Section>

      <WhatsAppBand icon title={<>Prefer a <ScriptWord>quick chat?</ScriptWord></>} text="Message us on WhatsApp for instant quotes and answers." />

      <Section next="brand" wave="layered" frond="right">
        <SectionHeading eyebrow="Quick answers" eyebrowClass="text-text-brand" title={<>Before you <ScriptWord>write</ScriptWord></>} />
        <div className="flex w-full flex-col gap-3">
          {faqs.map((q) => <FaqItem key={q} question={q} answer={pending} group="contact-faq" className="w-full" />)}
        </div>
      </Section>

      <PageCta title="Ready when you are" text="Book your transfer or tour in a few minutes." primary="Book now" frond="left" />
    </main>
  );
}
