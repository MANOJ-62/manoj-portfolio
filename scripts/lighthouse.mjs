import { spawn, spawnSync } from "node:child_process";
import { chromium } from "playwright";
import { readFile, rm } from "node:fs/promises";
const port = 4185;
const server = spawn(
  "python3",
  [
    "-m",
    "http.server",
    String(port),
    "--directory",
    "out",
    "--bind",
    "127.0.0.1",
  ],
  { stdio: "ignore" },
);
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try {
      await fetch(`http://127.0.0.1:${port}/`);
      ready = true;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  if (!ready) throw new Error("Static preview did not start");
  const file = "/tmp/portfolio-lighthouse-ci.json";
  const result = spawnSync(
    process.execPath,
    [
      "node_modules/lighthouse/cli/index.js",
      `http://127.0.0.1:${port}/`,
      "--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage",
      "--output=json",
      `--output-path=${file}`,
      "--quiet",
    ],
    {
      env: { ...process.env, CHROME_PATH: chromium.executablePath() },
      stdio: "inherit",
    },
  );
  if (result.status !== 0) throw new Error("Lighthouse process failed");
  const report = JSON.parse(await readFile(file, "utf8"));
  for (const [name, minimum] of Object.entries({
    performance: 0.9,
    accessibility: 0.95,
    "best-practices": 0.95,
    seo: 0.95,
  })) {
    const score = report.categories[name].score;
    console.log(`${name}: ${score * 100} (minimum ${minimum * 100})`);
    if (score < minimum) process.exitCode = 1;
  }
  await rm(file, { force: true });
} finally {
  server.kill();
}
