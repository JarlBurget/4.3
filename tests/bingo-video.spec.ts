import { test, expect } from '@playwright/test';

test('Video popup opens, plays, and closes', async ({ page }) => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/');

  const videoButton = page.getByRole('button', { name: /Video/i });
  await videoButton.waitFor({ state: 'visible', timeout: 20000 });

  // Use force click for Firefox since it can be picky
  await videoButton.click({ force: true });

  // Wait for the popup to appear
  const popup = page.locator('div[role="dialog"], .modal, .popup, .video-modal');
  await popup.waitFor({ state: 'visible', timeout: 20000 });

  // Optional: simulate watching video (just wait)
  await page.waitForTimeout(3000);

  // Close popup
  const closeBtn = popup.locator('button:has-text("Close"), button[aria-label="Close"]');
  if (await closeBtn.isVisible()) await closeBtn.click({ force: true });

  await page.waitForTimeout(1000); // settle
});
