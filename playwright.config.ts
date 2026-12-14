import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  webServer: {
    command: "python3 -m http.server 4174 --directory out --bind 127.0.0.1",
    url: "http://127.0.0.1:4174",
    reuseExistingServer: false,
  },
  use: { baseURL: "http://127.0.0.1:4174" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 5"] } },
  ],
});
