import { test, expect } from "@playwright/test";
import { apps, getSauceDemoCredentials } from "../../config/apps.js";
import { SaucedemoLoginPage } from "../../pages/Saucedemo_POMs/Saucedemo_Login.js";

test("Login succeeds with standard credentials @smoke @regression @standard_user", async ({
  page,
}) => {
  const loginPage = new SaucedemoLoginPage(page);
  const credentials = getSauceDemoCredentials("standard_user");

  await loginPage.open();
  await loginPage.loginWithCredentials(
    credentials.username,
    credentials.password,
  );

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText("Products", { exact: true })).toBeVisible();
});

test("Login rejects invalid credentials @regression @standard_user", async ({
  page,
}) => {
  const loginPage = new SaucedemoLoginPage(page);
  const credentials = getSauceDemoCredentials("standard_user");

  await loginPage.open();
  await loginPage.loginWithCredentials(
    `${credentials.username}-invalid`,
    credentials.password,
  );

  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("Login rejects a locked-out user @regression @locked_out_user", async ({
  page,
}) => {
  const loginPage = new SaucedemoLoginPage(page);

  await loginPage.open();
  await loginPage.loginAs("locked_out_user");

  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: Sorry, this user has been locked out.",
  );
  await expect(page).toHaveURL(`${apps.saucedemo.baseURL}/`);
});

test("Protected inventory redirects a logged-out user @regression @logged_out", async ({
  page,
}) => {
  const loginPage = new SaucedemoLoginPage(page);

  await loginPage.openProtectedInventoryWhileLoggedOut();

  await expect(page).toHaveURL(`${apps.saucedemo.baseURL}/`);
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
});
