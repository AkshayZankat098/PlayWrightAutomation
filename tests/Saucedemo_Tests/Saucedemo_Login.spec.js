import { test, expect } from '../fixtures/saucedemo.fixture.js';
import { apps, getSauceDemoCredentials } from '../../config/apps.js';

test('Login succeeds with standard user', async ({ page, loginPage }) => {

  console.log('Test Case 01 Started: Login succeeds with standard user');
  const credentials = getSauceDemoCredentials('standard_user');
  await loginPage.open();
  await loginPage.loginWithCredentials(credentials.username, credentials.password);
  await expect(page).toHaveURL(apps.saucedemo.baseURL + '/inventory.html');
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
   console.log('Test Case 01 END');

});


test('Login fails with invalid credentials', async ({ loginPage }) => {

  console.log('Test Case 02 Started: Login fails with invalid credentials');
  const credentials = getSauceDemoCredentials('standard_user');
  await loginPage.open();
  await loginPage.loginWithCredentials(`${credentials.username}-invalid`, credentials.password);
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
  console.log('Test Case 02 END');

});


test('Login failed with locked-out user', async ({ page, loginPage }) => {

  console.log('Test Case 03 Started: Login failed with locked-out user');
  const credentials = getSauceDemoCredentials('locked_out_user');
  await loginPage.open();
  await loginPage.loginWithCredentials(credentials.username, credentials.password);
  await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).toHaveURL(apps.saucedemo.baseURL);
  console.log('Test Case 03 END');

});


test('Protected inventory redirects a logged-out user', async ({ page, loginPage }) => {

  console.log('Test Case 04 Started: Protected inventory redirects a logged-out user');
  await loginPage.openProtectedInventoryWhileLoggedOut();
  await expect(page).toHaveURL(apps.saucedemo.baseURL);
  await expect(loginPage.errorMessage).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  console.log('Test Case 04 END');

});

test('Login with performance glitch user', async ({ page, loginPage }) => {

  console.log('Test Case 05 Started: Login with performance glitch user');
  const credentials = getSauceDemoCredentials('performance_glitch_user');
  await loginPage.open();
  await loginPage.loginWithCredentials(credentials.username, credentials.password);
  await expect(page).toHaveURL(apps.saucedemo.baseURL + '/inventory.html');
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  console.log('Test Case 05 END');

});


test('Problem user shows the correct image for each product', async ({ page, loginPage }) => {

  console.log('Test Case 06 Started: Problem user product image validation');
  const credentials = getSauceDemoCredentials('problem_user');
  await loginPage.open();
  await loginPage.loginWithCredentials(credentials.username, credentials.password);
  await expect(page).toHaveURL(apps.saucedemo.baseURL + '/inventory.html');

  // Verify Backpack image is incorrect
  await expect(page.getByRole('img', { name: 'Sauce Labs Backpack' })).not.toHaveAttribute('src', /sauce-backpack/);

  // Verify Bike Light image is incorrect
  await expect(page.getByRole('img', { name: 'Sauce Labs Bike Light' })).not.toHaveAttribute('src', /sauce-bike-light/);

});

