import "dotenv/config";
import { defineConfig } from "@playwright/test";
import { appNames, apps } from "./config/apps.js";

const requestedApp = process.env.APP ?? "all";

function isAppName(value) {
  return appNames.includes(value);
}

if (requestedApp !== "all" && !isAppName(requestedApp)) {
  throw new Error(
    `Unknown APP "${requestedApp}". Choose: ${appNames.join(", ")}, or all.`,
  );
}

const selectedApps = requestedApp === "all" ? appNames : [requestedApp];

const projects = selectedApps.map((appName) => {
  if (appName === "restful-booker") {
    return {
      name: "restful-booker-api",
      testMatch: "**/RestfulBooker_Tests/**/*.spec.js",
      use: {
        browserName: "chromium",
        baseURL: apps["restful-booker"].baseURL,
      },
    };
  }

  const testMatch =
    appName === "saucedemo"
      ? ["**/Saucedemo_Tests/**/*.spec.js", "**/triage/**/*.spec.js"]
      : "**/TodoMVC_Tests/**/*.spec.js";

  return {
    name: `${appName}-ui`,
    testMatch,
    use: {
      browserName: "chromium",
      baseURL: apps[appName].baseURL,
      ...(appName === "saucedemo" ? { testIdAttribute: "data-test" } : {}),
    },
  };
});

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 4 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [["list"], ["html", { outputFolder: "reports", open: "never" }]],
  outputDir: "test-results",
  use: {
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
  projects,
});
