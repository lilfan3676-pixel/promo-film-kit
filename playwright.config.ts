import { defineConfig } from "@playwright/test";

// Runs headless in the background against a production build (next start).
// Uses the installed Google Chrome: Playwright's own Chromium has no H.264/AAC encoders.
export default defineConfig({
  testDir: "tests",
  timeout: 15 * 60 * 1000,
  reporter: [["list"]],
  outputDir: "tests/output/artifacts",
  use: {
    baseURL: process.env.BASE_URL || "http://localhost:3123",
    headless: true,
    viewport: { width: 1600, height: 1000 },
    acceptDownloads: true,
  },
  projects: [
    {
      name: "chrome",
      use: { channel: "chrome", launchOptions: { args: ["--enable-webgl", "--ignore-gpu-blocklist", "--use-angle=metal", "--autoplay-policy=no-user-gesture-required"] } },
    },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: process.env.BASE_URL ? undefined : { command: "npx next start -p 3123", url: "http://localhost:3123", reuseExistingServer: true, timeout: 120 * 1000 },
});
