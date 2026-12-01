// Each service and the field in Sanity's "Booking price formula" that holds its rate.
const rateFields = {
  "Airport transfer": "airportTransfer",
  "Private tour": "privateTour",
  "Event transport": "eventTransport",
  Chauffeur: "chauffeur",
} as const;

export type Service = keyof typeof rateFields;
export const services = Object.keys(rateFields) as Service[];

// Service rates are a % of the vehicle's price per day.
export type Pricing = Record<(typeof rateFields)[Service] | "includedPassengers" | "extraPassengerPrice", number>;

// (vehicle price per day × service rate %) + (passengers above the included number × extra passenger price), in whole euros.
// null = no estimate: the vehicle has no price like "€60", or the passenger count is not valid.
// shortcut: distance, trip length and the airport route prices are not used; add them when the client has real rules.
export function estimatePrice(pricing: Pricing, service: Service, vehiclePrice: string, passengers: number) {
  const perDay = Number(/^€(\d+)$/.exec(vehiclePrice.trim())?.[1] ?? 0);
  if (!perDay || !Number.isInteger(passengers) || passengers < 1) return null;
  const extra = Math.max(0, passengers - pricing.includedPassengers) * pricing.extraPassengerPrice;
  return Math.round((perDay * pricing[rateFields[service]]) / 100 + extra);
}
