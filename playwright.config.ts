import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  timeout: 120_000,
  retries: 2,
  use: {
    baseURL: "https://www.saucedemo.com",
    viewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } }
  ]
});