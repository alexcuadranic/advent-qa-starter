import { expect, test } from '@playwright/test';

// Run this once after the setup: `npx playwright test smoke` → you should see "1 passed".
test('smoke: Workshop OS is up', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Welcome to Workshop OS' })).toBeVisible();
});
