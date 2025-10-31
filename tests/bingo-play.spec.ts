import { test, expect } from '@playwright/test';

test('Game page: open Java card and answer question', async ({ page, browserName }) => {
  await page.goto('https://tutvumisbingo.ita.voco.ee/#/');

  // Click the “Mängi” button
  const playButton = page.getByRole('button', { name: /Mängi/i });
  await expect(playButton).toBeVisible({ timeout: 10000 });
  await playButton.click();

  // Wait for /game page
  await expect(page).toHaveURL(/#\/game/, { timeout: 10000 });

  // Locate the Java cell
  const javaCell = page.locator('button[data-testid="cell-java"]');
  await expect(javaCell).toBeVisible({ timeout: 10000 });

  // 🔧 WebKit-safe click
  if (browserName === 'webkit') {
    await page.evaluate((el) => (el as HTMLElement).click(), await javaCell.elementHandle());
  } else {
    await javaCell.click();
  }

  // Wait for question modal
  const modal = page.locator('div[role="dialog"], [data-testid*="question"], .question, .dialog-content');
  await modal.first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {
    console.log('⚠️ Modal not detected, trying fallback...');
  });

  // Wait for first answer button
  const answerButton = page.locator('button[data-testid^="answer-"], button:has-text("tsükkel"), button:has-text("While")');
  await expect(answerButton.first()).toBeVisible({ timeout: 15000 });

  // WebKit-safe click on answer
  if (browserName === 'webkit') {
    await page.evaluate((el) => (el as HTMLElement).click(), await answerButton.first().elementHandle());
  } else {
    await answerButton.first().click();
  }

  // Optional delay to see result
  await page.waitForTimeout(3000);
});