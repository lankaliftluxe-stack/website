import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";

// The editor. Hosted by Sanity (`npx sanity deploy`), not part of the website.
export default defineConfig({
  title: "LankaLiftLuxe",
  projectId: "xega2p6b",
  dataset: "production",
  plugins: [
    structureTool({
      // the price formula opens as one fixed document, not a list
      structure: (S) =>
        S.list().title("Content").items([
          S.listItem().id("bookingPricing").title("Booking price formula").child(S.document().schemaType("bookingPricing").documentId("bookingPricing")),
          S.divider(),
          ...S.documentTypeListItems().filter((item) => item.getId() !== "bookingPricing"),
        ]),
    }),
  ],
  document: { newDocumentOptions: (options) => options.filter((o) => o.templateId !== "bookingPricing") },
  schema: { types: schemaTypes },
});
