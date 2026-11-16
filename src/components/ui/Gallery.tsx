import Image from "next/image";

// rows: each inner array is one row of image paths; photos in a row share the width equally.
export default function Gallery({ rows }: { rows: string[][] }) {
  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, r) => (
        <div key={r} className="flex gap-4 max-md:flex-col">
          {row.map((src) => (
            <div key={src} className="relative h-[280px] md:flex-1 overflow-clip">
              <Image src={src} alt="" fill sizes="(min-width: 1280px) 632px, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
