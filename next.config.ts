import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components ("use cache") hangs on Cloudflare Workers, so pages read Sanity fresh on each request.
  images: { remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// Lets `next dev` use Cloudflare bindings.
initOpenNextCloudflareForDev();
