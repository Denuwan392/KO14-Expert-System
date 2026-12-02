import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  use: {
    baseURL: process.env.KO14_FRONTEND_URL || "http://127.0.0.1:5173",
    headless: true,
    launchOptions: process.env.KO14_CHROME_PATH
      ? { executablePath: process.env.KO14_CHROME_PATH }
      : {},
  },
});
