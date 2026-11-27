import { cacheLife } from "next/cache";
import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

// All documents of one type in display order, or the fallback while there are none.
// Pass a photo size (2x the card) for types that have a photo.
export async function getCards<T extends object>(type: string, fallback: T[], photo?: { width: number; height: number }): Promise<T[]> {
  "use cache";
  cacheLife("minutes"); // edits in Sanity appear on the site within about a minute
  const filter = photo ? "_type == $type && defined(image.asset)" : "_type == $type";
  const docs = await client.fetch(`*[${filter}] | order(order asc)`, { type });
  if (!docs.length) return fallback;
  if (!photo) return docs;
  const images = createImageUrlBuilder(client);
  return docs.map((d: T & { image: { asset: { _ref: string } } }) => ({
    ...d,
    image: images.image(d.image).width(photo.width).height(photo.height).fit("crop").url(),
  }));
}
