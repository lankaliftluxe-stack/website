import Image from "next/image";

// White row card: square photo on the left, title and text on the right.
export default function ServiceCard({ image, title, text }: { image: string; title: string; text: string }) {
  return (
    <article data-aos="fade-up" suppressHydrationWarning className="group flex items-center gap-5 rounded-[3px] bg-bg-surface p-4 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative size-27.5 shrink-0 overflow-hidden rounded-[3px]">
        <Image src={image} alt="" fill sizes="110px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="type-h5 text-text-primary">{title}</h3>
        <p className="type-body text-text-secondary">{text}</p>
      </div>
    </article>
  );
}
