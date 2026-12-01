import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// shortcut: no incremental cache (R2), so cached data is rebuilt per Worker instance and Sanity edits show quickly.
// Add R2 (see the OpenNext Cloudflare caching docs) if Sanity traffic or speed becomes a problem.
export default defineCloudflareConfig();
