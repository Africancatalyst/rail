import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Add R2/KV-backed caches here later if needed:
  // incrementalCache: r2IncrementalCache,
  // tagCache: d1TagCache,
  // queue: doQueue,
});
