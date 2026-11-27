"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";

// The editor, served by the website at /studio.
export default defineConfig({
  basePath: "/studio",
  title: "LankaLiftLuxe",
  projectId: "xega2p6b",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
