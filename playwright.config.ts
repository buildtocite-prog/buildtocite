import fs from 'fs';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

const envTestPath = path.resolve(__dirname, '.env.test.local');
if (fs.existsSync(envTestPath)) {
  for (const line of fs.readFileSync(envTestPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000';
export const STUDENT_AUTH_FILE = path.resolve(__dirname, 'playwright/.auth/student.json');
export const PRO_AUTH_FILE = path.resolve(__dirname, 'playwright/.auth/professional.json');
export const STUDENT2_AUTH_FILE = path.resolve(__dirname, 'playwright/.auth/student2.json');
export const PRO2_AUTH_FILE = path.resolve(__dirname, 'playwright/.auth/pro2.json');
export const EXTRA_AUTH_FILE = path.resolve(__dirname, 'playwright/.auth/extra.json');

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 3,
  timeout: 45_000,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium-desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 900 },
        storageState: STUDENT_AUTH_FILE,
      },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 7'],
        storageState: STUDENT_AUTH_FILE,
      },
      dependencies: ['setup'],
    },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: 'npm run start',
        url: 'http://localhost:3000',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
});