import fs from 'fs';
import path from 'path';
import { test as setup, expect, type Page } from '@playwright/test';

const STUDENT_AUTH_FILE = path.resolve(__dirname, '../../playwright/.auth/student.json');
const PRO_AUTH_FILE = path.resolve(__dirname, '../../playwright/.auth/professional.json');

async function loginAndSaveState(
  page: Page,
  email: string | undefined,
  password: string | undefined,
  outFile: string
) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  if (!email || !password) {
    await page.context().storageState({ path: outFile });
    return;
  }

  await page.goto('/login', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('engineer@example.com').fill(email);
  await page.getByPlaceholder('Minimum 6 characters').fill(password);
  await page.getByRole('button', { name: /Login & Enter Homepage/i }).click();

  await page.waitForURL('**/workspace', { timeout: 25_000 });
  await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible({
    timeout: 15_000,
  });

  await page.context().storageState({ path: outFile });
}

setup('authenticate student session', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_STUDENT_EMAIL,
    process.env.PLAYWRIGHT_STUDENT_PASSWORD,
    STUDENT_AUTH_FILE
  );
});

setup('authenticate professional session', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_PRO_EMAIL,
    process.env.PLAYWRIGHT_PRO_PASSWORD,
    PRO_AUTH_FILE
  );
});