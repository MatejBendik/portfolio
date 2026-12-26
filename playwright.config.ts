import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3174",
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"], timezoneId: "America/Los_Angeles" } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: [
    { command: "node tests/contributions.mjs", port: 3175 },
    {
      command: "pnpm dev --port 3174 --hostname 127.0.0.1",
      url: "http://127.0.0.1:3174",
      env: { GITHUB_CONTRIBUTIONS_API_URL: "http://127.0.0.1:3175" },
      timeout: 120_000,
    },
  ],
});
