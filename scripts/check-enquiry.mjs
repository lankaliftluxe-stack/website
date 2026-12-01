// Run: node scripts/check-enquiry.mjs (sends nothing)
import assert from "node:assert/strict";
import { enquiryHtml, enquiryText, isValidEnquiry } from "../src/lib/enquiry.ts";

const form = (fields) => {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
};
const ok = { name: "Ann", email: "ann@example.com", phone: "+94 1" };

assert.equal(isValidEnquiry(form(ok)), true);
assert.equal(isValidEnquiry(form({ ...ok, name: "  " })), false);
assert.equal(isValidEnquiry(form({ ...ok, phone: "" })), false);
for (const email of ["", "ann", "ann@example", "a@b.com, c@d.com", "a@b.com\nx"]) assert.equal(isValidEnquiry(form({ ...ok, email })), false, email);
assert.equal(enquiryText(form({ pickup: "CMB", ...ok, time: "", other: "x" })), "Name: Ann\nEmail: ann@example.com\nPhone: +94 1\nPickup: CMB");

// what visitors type must never become HTML in the email
const html = enquiryHtml(form({ ...ok, name: "<script>alert(1)</script>", service: "Tour", message: 'a"><img src=x onerror=1>\nline2' }));
assert.ok(!html.includes("<script>") && !html.includes("<img"));
assert.ok(html.includes("&#60;script&#62;") && html.includes("line2") && html.includes("mailto:ann%40example.com") && html.includes("tel:+941"));
console.log("ok");
