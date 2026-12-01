import Image from "next/image";

// rows: each inner array is one row of image paths; photos in a row share the width equally.
export default function Gallery({ rows, height = "h-70" }: { rows: string[][]; height?: string }) {
  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, r) => (
        <div key={r} className="flex gap-4 max-md:flex-col">
          {row.map((src) => (
            <div key={src} className={`relative overflow-clip rounded-[3px] md:flex-1 ${height}`}>
              <Image src={src} alt="" fill sizes="(min-width: 1280px) 632px, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
