main cause and fix

Flaky:

await page.waitForTimeout(3000);
const price = await page.locator('.inventory_item_price').textContent();
expect(price).toBe('$29.99');

It waits a fixed time and reads the price only once, so a slow page can fail it.

Fixed:
await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');

Playwright retries until the price matches or the timeout ends.
Corrected spec: tests/triage/checkout.spec.js