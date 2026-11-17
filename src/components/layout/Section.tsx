import type { ReactNode } from "react";
import Decor from "../ui/Decor";
import WaveDivider from "../ui/WaveDivider";

// Section backgrounds. Each also gives the wave/leaf fill used when it is the NEXT section.
const tones = {
  page: { bg: "bg-bg-page text-text-primary", fill: "text-bg-page", leaf: "bg-bg-page" },
  brand: { bg: "bg-bg-brand text-text-on-brand", fill: "text-bg-brand", leaf: "bg-bg-brand" },
  accent: { bg: "bg-action-accent", fill: "text-action-accent", leaf: "bg-action-accent" },
  dark: { bg: "bg-bg-dark text-text-on-brand", fill: "text-bg-dark", leaf: "bg-bg-dark" },
};
export type Tone = keyof typeof tones;

type Props = {
  tone?: Tone;
  next?: Tone; // when set, the section ends in a wave in the next section's colour
  sprigs?: boolean; // two leaf sprigs above the wave (Home page design only)
  wave?: "rolling" | "swell" | "layered";
  frond?: "left" | "right"; // faint palm frond behind the content
  id?: string;
  className?: string; // extra classes for the inner container
  children: ReactNode;
};

// Page section: background tone, centred container with the standard vertical rhythm, optional decor.
export default function Section({ tone = "page", next, sprigs = false, wave = "rolling", frond, id, className = "", children }: Props) {
  return (
    <section id={id} className={`relative overflow-hidden ${tones[tone].bg}`}>
      {frond && (
        <Decor
          color={tone === "page" ? "bg-bg-brand" : "bg-neutral-white"}
          opacity={0.12}
          className={frond === "right" ? "-right-28 top-16 rotate-[-35deg]" : "-left-28 bottom-0 rotate-[35deg]"}
        />
      )}
      <div className={`container-page relative flex flex-col items-center gap-12 py-(--section-y) ${className}`}>{children}</div>
      {next && (
        <>
          {sprigs && <Decor kind="sprig-left" opacity={1} color={tones[next].leaf} className="leaf-sway bottom-8 left-1.5 max-lg:hidden" />}
          {sprigs && <Decor kind="sprig-right" opacity={1} color={tones[next].leaf} className="leaf-sway bottom-8 right-1.5 [animation-delay:80ms] max-lg:hidden" />}
          <WaveDivider variant={wave} className={`absolute inset-x-0 bottom-0 ${tones[next].fill}`} />
        </>
      )}
    </section>
  );
}
