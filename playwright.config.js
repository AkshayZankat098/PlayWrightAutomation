import "dotenv/config";
import { defineConfig } from "@playwright/test";
import { apps } from "./config/apps.js";

const SAUCEDEMO_URL = apps.SauceDemo?.baseURL ?? "https://www.saucedemo.com";
const TODOMVC_URL = apps.Todomvc?.baseURL ?? "https://demo.playwright.dev/todomvc/";

export default defineConfig({
  testDir: "./tests",

  projects: [
    /* 0. Setup: logs in once per role and saves sessions to .auth/ */
    {
      name: "setup",
      testMatch: /auth\.setup\.js/,
      use: {
        browserName: "chromium",
        baseURL: SAUCEDEMO_URL,
      },
    },

    /* 1. Saucedemo UI (waits for setup to finish first) */
    {
      name: "saucedemo-ui",
      testMatch: "**/Saucedemo_Tests/**/*.spec.js",
      dependencies: ["setup"],
      use: {
        browserName: "chromium",
        baseURL: SAUCEDEMO_URL,
      },
    },

    /* 2. TodoMVC UI */
    {
      name: "todomvc-ui",
      testMatch: "**/TodoMVC_Tests/**/*.spec.js",
      use: {
        browserName: "chromium",
        baseURL: TODOMVC_URL,
      },
    },

    /* 3. Restful Booker API */
    {
      name: "restful-booker-api",
      testMatch: "**/API_Tests/**/*.spec.js",
    },
  ],

  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 1,

  timeout: 30000,
  expect: {
    timeout: 10000,
  },

  reporter: [
    ["list"],
    ["html", { outputFolder: "reports", open: "never" }],
  ],

  outputDir: "test-results",

  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
});