// Run: node scripts/check-estimate.mjs
import assert from "node:assert/strict";
import { estimatePrice } from "../src/lib/estimate.ts";

const pricing = { airportTransfer: 80, privateTour: 100, eventTransport: 130, chauffeur: 110, includedPassengers: 2, extraPassengerPrice: 5 };
const price = (...args) => estimatePrice(pricing, ...args);

assert.equal(price("Private tour", "€80", 1), 80); // fewer than the included passengers: no discount
assert.equal(price("Private tour", "€80", 2), 80);
assert.equal(price("Private tour", "€80", 5), 95);
assert.equal(price("Airport transfer", "€80", 5), 79);
assert.equal(price("Event transport", "€65", 2), 85); // 84.5 rounds up
for (const bad of ["€000", "", "From €60", "€1.200"]) assert.equal(price("Chauffeur", bad, 2), null, bad);
for (const bad of [0, -1, 1.5, NaN]) assert.equal(price("Chauffeur", "€60", bad), null, String(bad));
console.log("ok");
