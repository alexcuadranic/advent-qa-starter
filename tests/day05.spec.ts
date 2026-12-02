import { expect, test } from '@playwright/test';
import { ELF } from './accounts';

// Day 5: Your First Spec. Follow the steps in the calendar, one TODO at a time.
// Run it with: npx playwright test day05

test('an elf can sign in and see the Elf Dashboard', async ({ page }) => {
  // TODO 1: open the login page (/login)

  // TODO 2: fill the "Email" field with ELF.email

  // TODO 3: fill the "Password" field with ELF.password

  // TODO 4: click the "Sign in" button

  // TODO 5: check that the "Elf Dashboard" heading is visible

  // TODO 6: replace '' with the text of the robot badge
  const badge = '';

  console.log(`🎁 Robot badge: ${badge}`);
  expect(badge, 'The robot badge is empty. Did you finish TODO 6?').toMatch(/^NP\{/);
});
