import { defineConfig, devices } from "@playwright/test";
import base from "./playwright.config";

// Firefox and WebKit, the engine inside Safari. First run: npx playwright install firefox webkit
export default defineConfig({
  ...base,
  projects: [
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "safari", use: { ...devices["Desktop Safari"] } },
    { name: "iphone", use: { ...devices["iPhone 15"] } },
    { name: "ipad", use: { ...devices["iPad (gen 11)"] } },
  ],
});
