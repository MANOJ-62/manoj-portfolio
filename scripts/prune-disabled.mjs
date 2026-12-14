import { rm } from "node:fs/promises";
// Next.js requires at least one catch-all static parameter. Remove its 404 sentinel from the export.
await rm(new URL("../out/__disabled-feature__", import.meta.url), {
  recursive: true,
  force: true,
});
