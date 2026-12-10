import { test as setup } from '@playwright/test';
import { getSauceDemoCredentials } from '../config/apps.js';

setup('login as problem user', async ({ page }) => {
  
  const { username, password } = getSauceDemoCredentials('problem_user');
  await page.goto('/');
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
  await page.waitForURL('**/inventory.html');
  await page.context().storageState({ path: '.auth/problem.json' });

});


setup('login as standard user', async ({ page }) => {

  const { username, password } = getSauceDemoCredentials('standard_user');
  await page.goto('/');
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
  await page.waitForURL('**/inventory.html');
  await page.context().storageState({ path: '.auth/standard.json' });

});