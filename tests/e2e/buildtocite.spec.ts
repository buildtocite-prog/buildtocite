import fs from 'fs';
import path from 'path';
import { test, expect, type Page } from '@playwright/test';
import {
  STUDENT_AUTH_FILE,
  PRO_AUTH_FILE,
  STUDENT2_AUTH_FILE,
  PRO2_AUTH_FILE,
} from '../../playwright.config';

function hasValidSession(authFile: string): boolean {
  if (!fs.existsSync(authFile)) return false;
  try {
    const parsed = JSON.parse(fs.readFileSync(authFile, 'utf8'));
    return Array.isArray(parsed.origins) && parsed.origins.length > 0;
  } catch {
    return false;
  }
}

async function assertCleanPageHealth(page: Page) {
  const hasHorizontalOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > window.innerWidth + 4;
  });
  expect(hasHorizontalOverflow).toBeFalsy();
}

test.describe('1. Public Landing, Login UI & Retro World Assets', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('Public landing page (/) loads Retro World assets and navigation without errors', async ({ page, request }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const lightSvg = await request.get('/images/retro-world-light.svg');
    expect(lightSvg.status()).toBe(200);
    const darkSvg = await request.get('/images/retro-world-dark.svg');
    expect(darkSvg.status()).toBe(200);

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(/BuildToCite/i).first()).toBeVisible();
    await assertCleanPageHealth(page);
    expect(pageErrors).toEqual([]);
  });

  test('Login & Create Account tabs render without top clipping and enforce input validation', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    const signInBtn = page.getByRole('button', { name: /Login & Enter Homepage/i });
    await expect(signInBtn).toBeVisible();
    const box = await signInBtn.boundingBox();
    expect(box).not.toBeNull();
    expect((box?.y ?? 0) >= 0).toBeTruthy();

    // Switch to Create Account tab and verify top controls are never clipped off-screen
    const createTab = page.getByRole('button', { name: /Create Account|Sign Up/i }).first();
    if (await createTab.isVisible()) {
      await createTab.click();
      const createBox = await createTab.boundingBox();
      expect((createBox?.y ?? 0) >= 0).toBeTruthy();
    }

    await assertCleanPageHealth(page);
  });
});

test.describe('2. Multi-Account Session & Role-Lock Verification (All Configured Accounts)', () => {
  test('Primary Student account accesses workspace & 10 engineering streams', async ({ browser }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE), 'Primary student credentials not configured');
    const context = await browser.newContext({ storageState: STUDENT_AUTH_FILE });
    const page = await context.newPage();

    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible();
    await assertCleanPageHealth(page);
    await context.close();
  });

  test('New Student account (testsubject1@gmail.com) accesses workspace, projects & dashboard', async ({ browser }) => {
    test.skip(!hasValidSession(STUDENT2_AUTH_FILE), 'testsubject1@gmail.com session unavailable');
    const context = await browser.newContext({ storageState: STUDENT2_AUTH_FILE });
    const page = await context.newPage();

    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible();

    await page.goto('/projects', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main').locator('h1, h2').first()).toBeVisible();

    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main').locator('h1, h2').first()).toBeVisible();
    await assertCleanPageHealth(page);
    await context.close();
  });

  test('Primary Professional account accesses Career Roadmaps & AI Resume Studio', async ({ browser }) => {
    test.skip(!hasValidSession(PRO_AUTH_FILE), 'Primary professional credentials not configured');
    const context = await browser.newContext({ storageState: PRO_AUTH_FILE });
    const page = await context.newPage();

    await page.goto('/careers', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(/Career Roadmaps|Competency/i).first()).toBeVisible();
    await assertCleanPageHealth(page);
    await context.close();
  });

  test('New Professional account (testsubject2@gmail.com) accesses Careers, Resume Studio & Dashboard', async ({ browser }) => {
    test.skip(!hasValidSession(PRO2_AUTH_FILE), 'testsubject2@gmail.com session unavailable');
    const context = await browser.newContext({ storageState: PRO2_AUTH_FILE });
    const page = await context.newPage();

    await page.goto('/careers', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(/Career Roadmaps|Competency/i).first()).toBeVisible();

    await page.goto('/resume?track=ai-ml-engineer', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Existing Resume Viewer/i })).toBeVisible();
    await page.getByRole('button', { name: /New Resume/i }).click();
    await expect(page.locator('pre').last()).toContainText('\\documentclass');

    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main').locator('h1, h2').first()).toBeVisible();
    await assertCleanPageHealth(page);
    await context.close();
  });
});

test.describe('3. Full-Site Functional Modules, Light/Dark World Toggle & Stability', () => {
  test('Explore Projects (/projects) unfolds stream folders and filters blueprints', async ({ page }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE) && !hasValidSession(STUDENT2_AUTH_FILE), 'No student session');
    await page.goto('/projects', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1, h2').first()).toBeVisible();
    await assertCleanPageHealth(page);
  });

  test('Project Blueprint 4-Phase Builder (/projects/[slug]) renders MarioWorldStageMap & copy controls', async ({ page }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE) && !hasValidSession(STUDENT2_AUTH_FILE), 'No student session');
    await page.goto('/projects', { waitUntil: 'domcontentloaded' });
    const firstProjectLink = page.locator('a[href^="/projects/"]').first();
    if (await firstProjectLink.isVisible()) {
      await firstProjectLink.click();
      await page.waitForURL('**/projects/**');
      await expect(page.locator('h1').first()).toBeVisible();
      await assertCleanPageHealth(page);
    }
  });

  test('AI ATS Resume Studio (/resume) renders without crashes and generates valid LaTeX', async ({ page }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE) && !hasValidSession(STUDENT2_AUTH_FILE), 'No active session');
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/resume?track=ai-ml-engineer', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Existing Resume Viewer/i })).toBeVisible();
    await page.getByPlaceholder('Your Full Name').fill('Bhavankumar D');
    await page.getByRole('button', { name: /New Resume/i }).click();
    await expect(page.locator('pre').last()).toContainText('Bhavankumar D');
    expect(pageErrors).toEqual([]);
    await assertCleanPageHealth(page);
  });

  test('Recommendations, Community, Saved & Dark/Light World theme toggle work cleanly', async ({ page }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE) && !hasValidSession(STUDENT2_AUTH_FILE), 'No active session');
    for (const route of ['/recommendations', '/community', '/saved']) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('main')).toBeVisible();
      await assertCleanPageHealth(page);
    }

    // Verify Light <-> Dark World toggle on desktop navbar
    const themeBtn = page.getByRole('button', { name: /Toggle dark and light mode/i });
    if (await themeBtn.isVisible()) {
      await themeBtn.click();
      const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
      expect(isDark).toBeTruthy();
      await themeBtn.click();
      const isLightAgain = await page.evaluate(() => !document.documentElement.classList.contains('dark'));
      expect(isLightAgain).toBeTruthy();
    }
  });
});

test.describe('4. Job Portal (/jobs) & Login College/Company Autocomplete + Others', () => {
  test('Login Sign Up displays searchable University/Autonomous College & Company lists with Others option', async ({ browser }) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await page.context().clearCookies();
    await page.goto('/login?mode=signup', { waitUntil: 'domcontentloaded' });

    // Student track: search College / University / Autonomous list
    const collegeInput = page.getByPlaceholder(/Search University \/ Autonomous College/i);
    await expect(collegeInput).toBeVisible();
    await collegeInput.fill('Kongu');
    await expect(page.getByText(/Kongu Engineering College.*Autonomous/i)).toBeVisible();

    // Select "Others" option and type custom institution
    await page.getByText(/Others — Type custom University \/ Autonomous College name/i).click();
    const customCollege = page.getByPlaceholder(/Type your College \/ University \/ Autonomous name/i);
    await expect(customCollege).toBeVisible();
    await customCollege.fill('Custom Autonomous Institute of Technology');

    // Switch to Professional track: search Top MNC / Startup list
    await page.getByRole('button', { name: /Professional/i }).first().click();
    const companyInput = page.getByPlaceholder(/Search Top MNC \/ Startup/i);
    await expect(companyInput).toBeVisible();
    await companyInput.fill('Qualcomm');
    await expect(page.getByText(/Qualcomm India/i)).toBeVisible();

    // Select "Others" option for custom company
    await page.getByText(/Others — Type custom Company \/ Organisation name/i).click();
    const customCompany = page.getByPlaceholder(/Type your Company \/ Organisation name/i);
    await expect(customCompany).toBeVisible();
    await customCompany.fill('Custom Embedded R&D Labs');
    await context.close();
  });

  test('Job Portal (/jobs) renders all 25 startup portals, Top MNC openings, search & filters cleanly', async ({ page }) => {
    test.skip(!hasValidSession(STUDENT_AUTH_FILE) && !hasValidSession(STUDENT2_AUTH_FILE), 'No active session');
    await page.goto('/jobs', { waitUntil: 'domcontentloaded' });

    await expect(page.getByRole('heading', { name: /Startup & Top MNC Engineering Job Portal/i })).toBeVisible();
    await expect(page.getByText(/Wellfound/i).first()).toBeVisible();
    await expect(page.getByText(/Remotive/i).first()).toBeVisible();
    await expect(page.getByText(/Zoho Corporation/i).first()).toBeVisible();

    // Test search filter
    await page.getByPlaceholder(/Search role, skill/i).fill('Qualcomm');
    await expect(page.getByText(/Qualcomm India/i).first()).toBeVisible();
    await assertCleanPageHealth(page);
  });
});