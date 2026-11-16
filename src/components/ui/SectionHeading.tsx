import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

// The orange script word inside a heading, e.g. Discover the best <ScriptWord>of</ScriptWord> Sri Lanka.
export function ScriptWord({ children }: { children: ReactNode }) {
  return <span className="script font-script font-bold text-text-highlight">{children}</span>;
}

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  onDark?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, align = "center", onDark }: Props) {
  const center = align === "center";
  return (
    <div className={`flex flex-col gap-3 ${center ? "items-center text-center" : "items-start"}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className={`type-h2 ${onDark ? "text-text-on-brand" : "text-text-primary"}`}>{title}</h2>
      {subtitle && (
        <p className={`type-body-large max-w-[720px] ${onDark ? "text-text-on-brand" : "text-text-secondary"}`}>{subtitle}</p>
      )}
    </div>
  );
}
