import { test } from '@playwright/test';
import { saucedemo } from '../../constants/constants';

test.beforeEach(async ({ page }) => {
  await page.goto(saucedemo);
});

export { test };
