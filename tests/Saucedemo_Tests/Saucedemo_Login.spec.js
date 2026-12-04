import { expect } from '@playwright/test';
import { test } from '../Tests_Fixtures/Objects_fixture';
import { saucedemo } from '../../constants/constants';

test('Login success with valid credentials', async ({ saucedemoPage }) => {
  await saucedemoPage.login_With_Valid_Credentials();
  await expect(saucedemoPage.page).toHaveURL(/\/inventory\.html$/);
  await expect(saucedemoPage.page.getByText('Products', { exact: true })).toBeVisible();
});


test('Login failure with invalid credentials', async ({ saucedemoPage }) => {
  await saucedemoPage.login_With_Invalid_Credentials();
  await expect(saucedemoPage.page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('Login with locked out user credentials', async ({ saucedemoPage }) => {
  await saucedemoPage.login_With_Locked_Out_User_Credentials();
  await expect(saucedemoPage.page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(saucedemoPage.page).toHaveURL(saucedemo);
});

test('Accessing protected URL while logged out', async ({ saucedemoPage }) => {
  await saucedemoPage.Protected_URL_While_Logged_Out();
  await expect(saucedemoPage.page).toHaveURL('https://www.saucedemo.com/');
  await expect(saucedemoPage.page.locator('[data-test="error"]')).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
});





