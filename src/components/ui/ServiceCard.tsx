import Image from "next/image";

// White row card: square photo on the left, title and text on the right.
export default function ServiceCard({ image, title, text }: { image: string; title: string; text: string }) {
  return (
    <article className="flex items-center gap-5 rounded-[3px] bg-bg-surface p-4">
      <div className="relative size-27.5 shrink-0">
        <Image src={image} alt="" fill sizes="110px" className="rounded-[3px] object-cover" />
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="type-h5 text-text-primary">{title}</h3>
        <p className="type-body text-text-secondary">{text}</p>
      </div>
    </article>
  );
}
