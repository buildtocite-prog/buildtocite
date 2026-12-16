import fs from 'fs';
import path from 'path';
import { test as setup, expect, type Page } from '@playwright/test';

const AUTH_DIR = path.resolve(__dirname, '../../playwright/.auth');
const STUDENT_AUTH_FILE = path.join(AUTH_DIR, 'student.json');
const PRO_AUTH_FILE = path.join(AUTH_DIR, 'professional.json');
const STUDENT2_AUTH_FILE = path.join(AUTH_DIR, 'student2.json');
const PRO2_AUTH_FILE = path.join(AUTH_DIR, 'pro2.json');
const EXTRA_AUTH_FILE = path.join(AUTH_DIR, 'extra.json');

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

setup('1. authenticate primary student account', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_STUDENT_EMAIL,
    process.env.PLAYWRIGHT_STUDENT_PASSWORD,
    STUDENT_AUTH_FILE
  );
});

setup('2. authenticate primary professional account', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_PRO_EMAIL,
    process.env.PLAYWRIGHT_PRO_PASSWORD,
    PRO_AUTH_FILE
  );
});

setup('3. authenticate new student account (testsubject1@gmail.com)', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_STUDENT2_EMAIL,
    process.env.PLAYWRIGHT_STUDENT2_PASSWORD,
    STUDENT2_AUTH_FILE
  );
});

setup('4. authenticate new professional account (testsubject2@gmail.com)', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_PRO2_EMAIL,
    process.env.PLAYWRIGHT_PRO2_PASSWORD,
    PRO2_AUTH_FILE
  );
});

setup('5. authenticate optional extra account if configured', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.PLAYWRIGHT_EXTRA_EMAIL,
    process.env.PLAYWRIGHT_EXTRA_PASSWORD,
    EXTRA_AUTH_FILE
  );
});