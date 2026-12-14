import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
async function size(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    total += entry.isDirectory()
      ? await size(path)
      : entry.name.endsWith(".js")
        ? (await stat(path)).size
        : 0;
  }
  return total;
}
const bytes = await size("out/_next/static");
const limit = 2_000_000;
console.log(
  `Static JavaScript budget: ${bytes}/${limit} bytes (uncompressed, all chunks)`,
);
if (bytes > limit) process.exitCode = 1;
