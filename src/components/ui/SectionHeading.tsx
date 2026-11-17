import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

// The orange script word inside a heading, e.g. Discover the best <ScriptWord>of</ScriptWord> Sri Lanka.
// "title" (44/52) sits in H2s, "display" (64/72) in H1s.
export function ScriptWord({ children, size = "title" }: { children: ReactNode; size?: "title" | "display" }) {
  return <span className={`script text-text-highlight ${size === "display" ? "type-script-display" : "type-script-title"}`}>{children}</span>;
}

// light: on cream/white. brand: on Tropical Green. accent: on Sunshine Yellow (script word turns green).
const tones = {
  light: { eyebrow: "text-text-highlight-strong", title: "text-text-primary", sub: "text-text-secondary" },
  brand: { eyebrow: "", title: "text-text-on-brand", sub: "text-text-on-brand" },
  accent: { eyebrow: "text-derived-green-dark", title: "text-neutral-white [&_.script]:text-text-brand", sub: "text-derived-green-dark" },
};

type Props = {
  eyebrow?: string;
  eyebrowClass?: string; // override the eyebrow colour, e.g. "text-text-on-brand"
  titleClass?: string; // override the title colours, e.g. "text-derived-green-dark [&_.script]:text-neutral-white"
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  tone?: keyof typeof tones;
};

export default function SectionHeading({ eyebrow, eyebrowClass, titleClass, title, subtitle, align = "center", tone = "light" }: Props) {
  const t = tones[tone];
  return (
    <div data-aos="fade-up" suppressHydrationWarning className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : "items-start"}`}>
      {eyebrow && <Eyebrow color={eyebrowClass ?? (t.eyebrow || undefined)}>{eyebrow}</Eyebrow>}
      <h2 className={`type-h2 ${titleClass ?? t.title}`}>{title}</h2>
      {subtitle && <p className={`type-body-large max-w-180 ${t.sub}`}>{subtitle}</p>}
    </div>
  );
}
