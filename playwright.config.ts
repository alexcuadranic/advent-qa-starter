import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  reporter: [['list']],
  use: {
    // Workshop OS. Override with: WORKSHOP_URL=http://localhost:3001 npx playwright test
    baseURL: process.env.WORKSHOP_URL ?? 'https://qa-advent-workshop.vercel.app',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
