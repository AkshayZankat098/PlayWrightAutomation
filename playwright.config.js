import "dotenv/config";
import { defineConfig } from "@playwright/test";
import { apps } from "./config/apps.js";

export default defineConfig ({

  testDir: "./tests",

    /* Projects is an array of objects.*/
    projects : [
      
      /* 3 main objects inside the projects array  1.saucedemo-ui   2.todomvc-ui  3.restful-booker-api */

      
      {
        name: "saucedemo-ui",
        testMatch: "**/Saucedemo_Tests/**/*.spec.js",

        /* Inner object */
        use: {
          browserName: "chromium",
          baseURL: apps.saucedemo.baseURL,
          },
      },

      {
        name: "todomvc-ui",
        testMatch: "**/TodoMVC_Tests/**/*.spec.js",
        use: {
          browserName: "chromium",
          baseURL: apps.todomvc.baseURL,
        },
      },

      {
        name: "restful-booker-api",
        testMatch: "**/RestfulBooker_Tests/**/*.spec.js",
      },

    ],
  

  fullyParallel : true,
  forbidOnly : Boolean(process.env.CI),
  retries : 2,
  workers : 4,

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
