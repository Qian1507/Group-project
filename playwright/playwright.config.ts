import path from 'node:path';
import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.BASE_URL || 'http://localhost:5173';

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: 'html',

  use: {
    baseURL,
    trace: 'on-first-retry',
    headless: process.env.CI ? true : false,
  },

  webServer: {
    command: 'npm run dev',
    cwd: path.resolve(__dirname, '../frontend/sportson-intranet'),
    url: baseURL,
    reuseExistingServer: true,
  },

  projects: [
    {
      name: 'auth-setup',
      testDir: './fixtures',
      testMatch: 'auth.setup.ts',
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // storageState: path.resolve(__dirname, 'fixtures/employee.storageState.json'),
        // Enable once the frontend rehydrates isLoggedIn from the auth_token cookie on load
      },
      dependencies: ['auth-setup'],
    },
  ],
});
