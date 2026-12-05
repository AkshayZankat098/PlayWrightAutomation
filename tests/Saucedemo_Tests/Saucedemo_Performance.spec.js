import { test, expect } from "../fixtures/saucedemo.fixture.js";

test.use({ userRole: "performance_glitch_user" });

test("Performance-glitch user can load the inventory @regression @performance_glitch_user", async ({
  productsPage,
}) => {
  test.setTimeout(60_000);

  await expect(productsPage.page).toHaveURL(/\/inventory\.html$/);
  await expect(productsPage.productNames).not.toHaveCount(0);
});
