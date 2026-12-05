import { test, expect } from "../fixtures/saucedemo.fixture.js";

test.use({ userRole: "problem_user" });

test("Problem user shows the correct image for each product @regression @problem_user", async ({
  productsPage,
}) => {
  test.fail(
    true,
    "Known problem_user defect: product images do not match their product names.",
  );

  await expect(
    productsPage.page.getByRole("img", { name: "Sauce Labs Backpack" }),
  ).toHaveAttribute("src", /sauce-backpack/);
  await expect(
    productsPage.page.getByRole("img", { name: "Sauce Labs Bike Light" }),
  ).toHaveAttribute("src", /sauce-bike-light/);
});
