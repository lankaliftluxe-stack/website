import {defineField, defineType} from 'sanity'
import {pricing} from '../fallback'

const amount = (name: keyof typeof pricing, title: string, description?: string) =>
  defineField({name, title, description, type: 'number', initialValue: pricing[name], validation: (r) => r.required().min(0)})
const rate = (name: keyof typeof pricing, title: string) =>
  amount(name, `${title} rate (%)`, "% of the vehicle's price per day. 100 = the full price, 80 = 20% less, 130 = 30% more.")

// One document only (see sanity.config.ts).
export const bookingPricing = defineType({
  name: 'bookingPricing',
  title: 'Booking price formula',
  type: 'document',
  description: 'Estimated price = (vehicle price per day × service rate) + (extra passengers × price per extra passenger). Set vehicle prices in "Fleet vehicle".',
  fields: [
    rate('airportTransfer', 'Airport transfer'),
    rate('privateTour', 'Private tour'),
    rate('eventTransport', 'Event transport'),
    rate('chauffeur', 'Chauffeur'),
    amount('includedPassengers', 'Passengers included in the price'),
    amount('extraPassengerPrice', 'Price per extra passenger (€)', 'Added for each passenger above the included number.'),
  ],
  preview: {prepare: () => ({title: 'Booking price formula'})},
})
