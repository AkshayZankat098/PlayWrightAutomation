import { test as base, expect } from "@playwright/test";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { apps } from "../../config/apps.js";
import { SaucedemoLoginPage } from "../../pages/Saucedemo_POMs/Saucedemo_Login.js";
import { ProductsPage } from "../../pages/Saucedemo_POMs/Sorting_AddRemove.js";

export const test = base.extend({
  userRole: ["standard_user", { scope: "worker", option: true }],

  storageState: async ({ workerStorageState }, use) => {
    await use(workerStorageState);
  },

  workerStorageState: [
    async ({ browser, userRole }, use, workerInfo) => {
      const stateDirectory = path.resolve(
        workerInfo.project.outputDir,
        ".auth",
      );
      const statePath = path.join(
        stateDirectory,
        `${userRole}-${workerInfo.parallelIndex}.json`,
      );

      try {
        await readFile(statePath);
      } catch (error) {
        if (!(
          error instanceof Error &&
          "code" in error &&
          error.code === "ENOENT"
        )) {
          throw error;
        }

        await mkdir(stateDirectory, { recursive: true });
        const page = await browser.newPage({
          baseURL: apps.saucedemo.baseURL,
          storageState: undefined,
        });
        try {
          const loginPage = new SaucedemoLoginPage(page);
          await loginPage.open();
          await loginPage.loginAs(userRole);
          await expect(page).toHaveURL(/\/inventory\.html$/);
          await page.context().storageState({ path: statePath });
        } finally {
          await page.close();
        }
      }

      await use(statePath);
    },
    { scope: "worker", timeout: 60_000 },
  ],

  productsPage: async ({ page }, use) => {
    await page.goto(
      new URL("/inventory.html", apps.saucedemo.baseURL).toString(),
    );
    await use(new ProductsPage(page));
  },
});

export { expect };
