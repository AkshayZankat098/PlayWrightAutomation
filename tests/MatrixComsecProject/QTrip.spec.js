const { test, expect } = require('@playwright/test');
const QtripPage = require('../../pages/QTrip/Qtrip');


test('Opens the QTrip homepage', async ({ page }) => {
  const qtripPage = new QtripPage(page);


  const promises = await page.goto('https://www.google.com');
  console.log(promises);


});
