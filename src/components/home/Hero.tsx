import Image from "next/image";
import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";
import ButtonOnDark from "../ui/ButtonOnDark";
import Icon from "../ui/Icon";
import TrustBadge from "../ui/TrustBadge";
import QuoteForm from "../ui/QuoteForm";
import { ScriptWord } from "../ui/SectionHeading";

const badges = [
  { icon: "shield-badge", label: "Safe & Reliable", description: "Fully insured vehicles" },
  { icon: "identity-card", label: "Professional Drivers", description: "English-speaking locals" },
  { icon: "airplane", label: "Flight Tracking", description: "On time, every time" },
  { icon: "price-tag", label: "Fixed EUR Pricing", description: "No hidden costs" },
  { icon: "online-chat", label: "24/7 Support", description: "WhatsApp anytime" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden text-text-on-brand">
      <Image src="/images/home/hero/1.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      {/* Photo above is the fallback until the video loads (or if it fails). Muted + playsInline are required for autoplay. */}
      <video autoPlay muted loop playsInline preload="metadata" aria-hidden className="absolute inset-0 size-full object-cover">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-bg-dark opacity-40" />
      <div className="container-page relative flex flex-col gap-16 pb-10 pt-12 lg:pt-22">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex max-w-170 flex-col items-start gap-6">
            <Eyebrow color="text-text-on-brand">Private transfers &amp; tours in Sri Lanka</Eyebrow>
            <h1 className="type-h1">
              Travel Sri Lanka <ScriptWord size="display">in</ScriptWord> comfort and style
            </h1>
            <Eyebrow color="text-text-on-brand">Your island story, beautifully told</Eyebrow>
            <p className="type-body-large max-w-140">
              Private airport transfers and curated tours with professional local drivers. Request a quote in minutes and we reply within a few hours.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="accent" href="/booking">Request a Quote</Button>
              <ButtonOnDark href="/private-tours">Explore Tours</ButtonOnDark>
            </div>
          </div>
          <QuoteForm className="w-full lg:w-105 lg:shrink-0" />
        </div>
        <div className="flex flex-wrap justify-center gap-4 border-t border-text-on-brand pt-7 lg:justify-between">
          {badges.map((b) => (
            <TrustBadge key={b.label} icon={<Icon name={b.icon} />} label={b.label} description={b.description} />
          ))}
        </div>
      </div>
    </section>
  );
}
