import Eyebrow from "../ui/Eyebrow";
import Button from "../ui/Button";
import WaveDivider from "../ui/WaveDivider";
import { ScriptWord } from "../ui/SectionHeading";

// Full-width photo banner with waves in the page colour at the top (flipped) and bottom.
export default function Banner() {
  return (
    <section className="relative flex min-h-140 flex-col items-center justify-center gap-5 overflow-hidden px-4 py-24 text-center text-text-on-brand">
      {/* Fixed background: the photo stays put while the section scrolls over it. shortcut: plain CSS background (not next/image); iOS Safari ignores fixed and scrolls it normally. */}
      <div role="img" aria-label="Sigiriya rock fortress from above" className="absolute inset-0 bg-cover bg-fixed bg-center" style={{ backgroundImage: "url(/_next/image?url=%2Fimages%2Fhome%2Ffull-banner%2F1.jpg&w=1920&q=75)" }} />
      <div className="absolute inset-0 bg-bg-dark opacity-50" />
      <WaveDivider className="absolute inset-x-0 top-0 -scale-y-100 text-bg-page" />
      <Eyebrow className="relative">Your journey begins here</Eyebrow>
      <h2 className="type-h1 relative max-w-225">
        Sri Lanka is <ScriptWord size="display">waiting</ScriptWord> for you
      </h2>
      <Button variant="accent" href="/booking" className="relative">Plan My Trip</Button>
      <WaveDivider className="absolute inset-x-0 bottom-0 text-bg-page" />
    </section>
  );
}
