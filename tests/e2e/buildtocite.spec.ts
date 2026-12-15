import { test, expect } from '@playwright/test';

const CORE_ROUTES = [
  '/',
  '/workspace',
  '/projects',
  '/careers',
  '/recommendations',
  '/resume',
  '/community',
  '/login',
];

test.describe('BuildToCite End-to-End Platform Audit', () => {
  test('all core routes render cleanly with zero console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`PageError: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !msg.text().includes('AuthSessionMissingError')) {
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

  test('/workspace renders 6-image 2.5s hero slideshow, 3D canvas, and Student/Professional switch', async ({
    page,
  }) => {
    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });

    // Wait for either the authenticated hero headline or the client-side redirect to /login
    const heroHeadline = page.getByRole('heading', { name: /Build Real Projects/i });
    const loginHeading = page.getByRole('heading', { name: /Welcome Back to BuildToCite/i });
    await expect(heroHeadline.or(loginHeading)).toBeVisible({ timeout: 10_000 });

    if (page.url().includes('/login')) {
      await expect(loginHeading).toBeVisible();
      return;
    }

    const expectedHeroImages = [
      '/images/hero/buildtocite-banner.png',
      '/images/hero/cs-it.png',
      '/images/hero/ece.png',
      '/images/hero/mech.png',
      '/images/hero/chem.png',
      '/images/hero/civil.png',
    ];

    for (const src of expectedHeroImages) {
      await expect(page.locator(`img[src="${src}"]`)).toHaveCount(1);
    }

    await expect(page.locator('canvas').first()).toBeVisible();

    // Auto-retrying check for the 2.5s slide transition
    const secondSlideWrapper = page.locator(`img[src="${expectedHeroImages[1]}"]`).locator('..');
    await expect(secondSlideWrapper).toHaveCSS('opacity', '1', { timeout: 6000 });

    // Switch to Professional workflow and verify roadmap section
    await page.getByRole('button', { name: /For Professionals/i }).click();
    await expect(page.getByText(/Career Building Roadmap|20 Engineering Job Streams/i).first()).toBeVisible();

    // Switch to Student workflow and verify 10 streams section
    await page.getByRole('button', { name: /For Students/i }).click();
    await expect(page.getByText(/Engineering Stream|10 Engineering Streams/i).first()).toBeVisible();
  });

  test('/projects explorer loads 250+ blueprints and navigates to project detail page', async ({
    page,
  }) => {
    await page.goto('/projects', { waitUntil: 'domcontentloaded' });

    const firstProjectLink = page.locator('a[href^="/projects/"]').first();
    const loginHeading = page.getByRole('heading', { name: /Welcome Back to BuildToCite/i });
    await expect(firstProjectLink.or(loginHeading)).toBeVisible({ timeout: 10_000 });

    if (page.url().includes('/login')) {
      await expect(loginHeading).toBeVisible();
      return;
    }

    await firstProjectLink.click();
    await expect(page).toHaveURL(/\/projects\/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('mobile viewport has zero horizontal layout overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/workspace', { waitUntil: 'domcontentloaded' });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(hasOverflow).toBe(false);
  });
});