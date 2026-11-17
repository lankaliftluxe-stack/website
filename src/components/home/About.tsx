import Image from "next/image";
import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import CountUp from "../ui/CountUp";

const features = [
  { icon: "identity-card", title: "Trusted local drivers", text: "Professional, English-speaking and fully insured" },
  { icon: "airplane", title: "Private airport transfers", text: "Meet and greet with live flight tracking" },
];

export default function About() {
  return (
    <Section sprigs next="accent" wave="rolling" className="gap-24! lg:flex-row lg:items-center">
      {/* Photo collage: proportions taken from the 600x600 Figma frame */}
      <div className="relative aspect-square w-full max-w-150 shrink-0">
        <div className="group absolute left-0 top-[10%] h-[90%] w-[78.33%] overflow-hidden">
          <Image src="/images/home/about/1.jpg" alt="Sri Lankan coastline from above" fill sizes="(min-width: 1024px) 470px, 80vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
        </div>
        <div className="group absolute left-[56.67%] top-0 h-1/2 w-[43.33%] overflow-hidden border-10 border-bg-page">
          <Image src="/images/home/about/2.jpg" alt="Ancient temple ruins" fill sizes="260px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
        </div>
        <div className="absolute left-[6.67%] top-[66.67%] flex flex-col gap-1 bg-bg-brand px-7 py-6 text-text-on-brand">
          <span className="type-h2"><CountUp to={10} suffix="+" /></span>
          <span className="type-body-small">Years of experience</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col items-start gap-6">
        <SectionHeading
          align="left"
          eyebrow="About LankaLiftLuxe"
          title={<>Local experts who treat <ScriptWord>every</ScriptWord> guest like family</>}
          subtitle="We are a Sri Lankan team of professional drivers and travel planners. From your first airport pickup to your last sunset on the south coast, we take care of every mile so you can simply enjoy the island."
        />
        <div className="grid w-full gap-10 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col gap-3">
              <Icon name={f.icon} size={32} color="var(--color-text-brand)" />
              <h3 className="type-h5">{f.title}</h3>
              <p className="type-body-small text-text-secondary">{f.text}</p>
            </div>
          ))}
        </div>
        <Button href="/about">More About Us</Button>
      </div>
    </Section>
  );
}
