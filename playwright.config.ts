import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Uses the Chrome already on this computer. The GitHub checks download their own browser.
const channel = process.env.CI ? undefined : "chrome";

// Tests run against the production build, so run "npm run build" first.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: `http://localhost:${port}`,
  },
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
  projects: [
    {
      name: "phone",
      use: { ...devices["Pixel 7"], channel, viewport: { width: 390, height: 844 } },
    },
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } },
    },
  ],
});
