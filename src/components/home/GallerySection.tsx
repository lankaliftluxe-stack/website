import Section from "../layout/Section";
import SectionHeading, { ScriptWord } from "../ui/SectionHeading";
import Gallery from "../ui/Gallery";

const g = (n: number) => `/images/home/gallery/${n}.jpg`;

export default function GallerySection() {
  return (
    <Section id="gallery" tone="brand" frond="left">
      <SectionHeading tone="brand" eyebrow="Gallery" title={<>Moments from <ScriptWord>the</ScriptWord> island</>} />
      <div className="w-full">
        <Gallery rows={[[1, 2, 3].map(g), [4, 5].map(g), [6, 7, 8, 9].map(g)]} />
      </div>
    </Section>
  );
}
