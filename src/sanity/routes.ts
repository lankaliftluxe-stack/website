import { airportRoutes } from "./fallback";
import { getCards } from "./getCards";

type Route = { title: string; meta: string; price: string; image: string; showOnHome?: boolean };

// One list of route prices for Home, "How it works" and the Airport Transfers page.
export const getRoutes = (photo: { width: number; height: number }) => getCards<Route>("airportRoute", airportRoutes, photo);

export const destination = (title: string) => title.replace(/^CMB\s*→\s*/, "");

// Ticked "Show on home page" in Sanity; until any is ticked, the design's four.
export function homeRoutes(routes: Route[]) {
  const ticked = routes.filter((r) => r.showOnHome);
  if (ticked.length) return ticked.slice(0, 4);
  return ["Negombo", "Kandy", "Galle", "Ella"].flatMap((name) => routes.filter((r) => destination(r.title) === name).slice(0, 1));
}
