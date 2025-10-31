import { test, expect } from '@playwright/test';

test('Homepage has title', async ({ page }) => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/');

  // Use regex + increased timeout for Firefox
  await expect(page).toHaveTitle(/Voco Bingo - mängi end kooli/i, { timeout: 15000 });
  
});
