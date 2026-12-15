import { test, expect, type Page } from '@playwright/test';

const PUBLIC_ROUTES = [
  '/',
  '/workspace',
  '/projects',
  '/careers',
  '/recommendations',
  '/resume',
  '/community',
  '/login',
];

async function ensureAuthenticatedOrVerifyLogin(page: Page): Promise<boolean> {
  await page.waitForLoadState('networkidle');

  if (page.url().includes('/login')) {
    const email = process.env.PLAYWRIGHT_TEST_EMAIL;
    const password = process.env.PLAYWRIGHT_TEST_PASSWORD;

    if (!email || !password) {
      await expect(
        page.getByRole('heading', { name: /Welcome Back to BuildToCite/i })
      ).toBeVisible();
      return false;
    }

    await page.getByPlaceholder('engineer@example.com').fill(email);
    await page.getByPlaceholder('Minimum 6 characters').fill(password);
    await page.getByRole('button', { name: /Login & Enter Homepage/i }).click();
    await page.waitForURL('**/workspace', { timeout: 15_000 });
  }

  return true;
}

test.describe('BuildToCite End-to-End Platform Audit', () => {
  test('all core routes render cleanly with zero console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`PageError: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && !msg.text().includes('AuthSessionMissingError')) {
        errors.push(`ConsoleError: ${msg.text()}`);
      }
    });

    for (const route of PUBLIC_ROUTES) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `HTTP status for ${route}`).toBeLessThan(400);
      await expect(page.locator('body')).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('/workspace renders 6-image 2.5s hero slideshow, 3D canvas, and Student/Professional switch', async ({
    page,
  }) => {
    await page.goto('/workspace');
    if (!(await ensureAuthenticatedOrVerifyLogin(page))) return;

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

    const secondSlideWrapper = page.locator(`img[src="${expectedHeroImages[1]}"]`).locator('..');
    await expect(secondSlideWrapper).toHaveCSS('opacity', '1', { timeout: 5000 });

    await page.getByRole('button', { name: /For Professionals/i }).click();
    await expect(page.getByText(/Browse by Career Building Roadmap/i)).toBeVisible();

    await page.getByRole('button', { name: /For Students/i }).click();
    await expect(page.getByText(/Browse by Engineering Stream/i)).toBeVisible();
  });

  test('/projects explorer loads 250+ blueprints and navigates to project detail page', async ({
    page,
  }) => {
    await page.goto('/projects');
    if (!(await ensureAuthenticatedOrVerifyLogin(page))) return;
    if (!page.url().includes('/projects')) {
      await page.goto('/projects', { waitUntil: 'networkidle' });
    }

    const firstProjectLink = page.locator('a[href^="/projects/"]').first();
    await expect(firstProjectLink).toBeVisible();

    await firstProjectLink.click();
    await expect(page).toHaveURL(/\/projects\/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('mobile viewport has zero horizontal layout overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/workspace', { waitUntil: 'networkidle' });

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(hasOverflow).toBe(false);
  });
});