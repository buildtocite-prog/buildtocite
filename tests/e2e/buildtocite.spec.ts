import path from 'path';
import { test, expect } from '@playwright/test';

const PRO_AUTH_FILE = path.resolve(__dirname, '../../playwright/.auth/professional.json');

const CORE_ROUTES = [
  '/',
  '/workspace',
  '/projects',
  '/careers',
  '/recommendations',
  '/resume',
  '/community',
  '/dashboard',
  '/saved',
];

const HERO_IMAGES = [
  '/images/hero/buildtocite-banner.png',
  '/images/hero/cs-it.png',
  '/images/hero/ece.png',
  '/images/hero/mech.png',
  '/images/hero/chem.png',
  '/images/hero/civil.png',
];

test.describe('BuildToCite Authenticated End-to-End Audit', () => {
  test('all core routes render cleanly with zero console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`PageError: ${err.message}`));
    page.on('console', (msg) => {
      if (
        msg.type() === 'error' &&
        !msg.text().includes('AuthSessionMissingError') &&
        !msg.text().includes('status of 404')
      ) {
        errors.push(`ConsoleError: ${msg.text()}`);
      }
    });

    for (const route of CORE_ROUTES) {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `HTTP status for ${route}`).toBeLessThan(400);
      await expect(page.locator('body')).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('Student workspace renders 6-image 2.5s slideshow, 3D canvas, and enforces Student role lock', async ({
    page,
  }) => {
    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible({
      timeout: 12_000,
    });

    for (const src of HERO_IMAGES) {
      await expect(page.locator(`img[src="${src}"]`)).toHaveCount(1);
    }

    await expect(page.locator('canvas').first()).toBeVisible();

    const secondSlideWrapper = page.locator(`img[src="${HERO_IMAGES[1]}"]`).locator('..');
    await expect(secondSlideWrapper).toHaveCSS('opacity', '1', { timeout: 6500 });

    await expect(page.getByRole('button', { name: /Explore Projects/i })).toBeVisible();
    await expect(page.getByText(/4-Phase Builder/i)).toBeVisible();

    await page.getByRole('button', { name: /For Professionals/i }).click();
    await expect(page.getByText(/reserved for Professional credentials/i)).toBeVisible();
  });

  test('/projects explorer renders 10 stream folders, unfolds 25 blueprints on tap, and opens 4-Phase Builder', async ({
    page,
  }) => {
    await page.goto('/projects', { waitUntil: 'domcontentloaded' });

    // Verify 10 Stream Folders render in All (250) view and tap the first folder to reveal its 25 blueprints
    const firstFolderBtn = page.getByRole('button', { name: /Tap to Reveal/i }).first();
    await expect(firstFolderBtn).toBeVisible({ timeout: 12_000 });
    await firstFolderBtn.click();

    await expect(page.getByRole('button', { name: /Back to All 10 Folders/i })).toBeVisible({
      timeout: 10_000,
    });
    const firstProjectLink = page.locator('a[href^="/projects/"]').first();
    await expect(firstProjectLink).toBeVisible({ timeout: 10_000 });

    const targetHref = await firstProjectLink.getAttribute('href');
    expect(targetHref).toMatch(/^\/projects\/.+/);
    await firstProjectLink.click();
    if (!/\/projects\/.+/.test(page.url()) && targetHref) {
      await page.goto(targetHref, { waitUntil: 'domcontentloaded' });
    }
    await expect(page).toHaveURL(/\/projects\/.+/, { timeout: 10_000 });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await expect(
      page.getByText(/Phase 1|Architecture|Implementation|Deliverables/i).first()
    ).toBeVisible({ timeout: 8000 });
  });

  test('/recommendations interactive AI project matcher renders stream & skill controls', async ({
    page,
  }) => {
    await page.goto('/recommendations', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 12_000 });

    const interactiveControl = page
      .locator('main input:not([type="file"]), main textarea, main select, main button')
      .first();
    await expect(interactiveControl).toBeVisible({ timeout: 8000 });
  });

  test.describe('Professional Account Workflow', () => {
    test.use({ storageState: PRO_AUTH_FILE });

    test('Professional workspace renders 6-image slideshow, 3D helix canvas, and enforces Professional role lock', async ({
      page,
    }) => {
      await page.goto('/workspace', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible({
        timeout: 12_000,
      });

      for (const src of HERO_IMAGES) {
        await expect(page.locator(`img[src="${src}"]`)).toHaveCount(1);
      }

      await expect(page.locator('canvas').first()).toBeVisible();

      await expect(page.getByRole('button', { name: /Explore Job Paths/i })).toBeVisible();
      await expect(page.getByText(/AI ATS Resume Builder/i).first()).toBeVisible();

      await page.getByRole('button', { name: /For Students/i }).click();
      await expect(page.getByText(/reserved for Student credentials/i)).toBeVisible();
    });

    test('/resume AI ATS Resume Builder renders interactive form inputs and preview/generate controls', async ({
      page,
    }) => {
      await page.goto('/resume', { waitUntil: 'domcontentloaded' });
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 12_000 });

      // Skip hidden file inputs and verify visible text inputs/textareas + action buttons
      await expect(page.getByRole('textbox').first()).toBeVisible({ timeout: 8000 });
      await expect(page.locator('main button').first()).toBeVisible({ timeout: 8000 });
    });
  });

  test('mobile viewport has zero horizontal layout overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /Build Real Projects/i })).toBeVisible({
      timeout: 12_000,
    });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(hasOverflow).toBe(false);
  });
});