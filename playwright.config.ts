import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3227",
    launchOptions: { executablePath: process.env.CHROMIUM },
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3227",
    url: "http://127.0.0.1:3227/work",
    env: {
      SITE_ORIGIN: "http://127.0.0.1:3227",
      DATABASE_URL: "",
      INQUIRY_TEST: "1",
    },
  },
});
