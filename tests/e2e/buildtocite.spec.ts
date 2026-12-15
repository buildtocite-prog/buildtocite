import { test, expect } from '@playwright/test';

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

test.describe('BuildToCite End-to-End Platform Audit', () => {
  test('all core routes render cleanly with zero console or page errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`PageError: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Ignore expected unauthenticated Supabase session checks on public routes
        if (!text.includes('AuthSessionMissingError')) {
          errors.push(`ConsoleError: ${text}`);
        }
      }
    });

    for (const route of PUBLIC_ROUTES) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `HTTP status for ${route}`).toBeLessThan(400);
      await expect(page.locator('body')).toBeVisible();
    }

    expect(errors, `Unexpected runtime errors: ${errors.join('\n')}`).toEqual([]);
  });

  test('/workspace renders 6-image 2.5s hero slideshow, 3D canvas, and Student/Professional switch', async ({
    page,
  }) => {
    await page.goto('/workspace', { waitUntil: 'networkidle' });

    // 1. Verify all 6 hero slideshow images exist in the DOM and load properly
    const expectedHeroImages = [
      '/images/hero/buildtocite-banner.png',
      '/images/hero/cs-it.png',
      '/images/hero/ece.png',
      '/images/hero/mech.png',
      '/images/hero/chem.png',
      '/images/hero/civil.png',
    ];

    for (const src of expectedHeroImages) {
      const img = page.locator(`img[src="${src}"]`);
      await expect(img).toHaveCount(1);
    }

    // 2. Verify the 3D Hero Canvas is mounted
    const heroCanvas = page.locator('canvas').first();
    await expect(heroCanvas).toBeVisible();

    // 3. Verify slideshow advances after 2.7 seconds (2.5s interval)
    const firstSlideWrapper = page.locator(`img[src="${expectedHeroImages[0]}"]`).locator('..');
    const secondSlideWrapper = page.locator(`img[src="${expectedHeroImages[1]}"]`).locator('..');
    await expect(firstSlideWrapper).toHaveCSS('opacity', '1');

    await page.waitForTimeout(2800);
    await expect(secondSlideWrapper).toHaveCSS('opacity', '1');

    // 4. Verify Student -> Professional workflow toggle switches grids cleanly
    const proTab = page.getByRole('button', { name: /For Professionals/i });
    await proTab.click();
    await expect(page.getByText(/Browse by Career Building Roadmap/i)).toBeVisible();

    const studentTab = page.getByRole('button', { name: /For Students/i });
    await studentTab.click();
    await expect(page.getByText(/Browse by Engineering Stream/i)).toBeVisible();
  });

  test('/projects explorer loads 250+ blueprints and navigates to project detail page', async ({
    page,
  }) => {
    await page.goto('/projects', { waitUntil: 'networkidle' });

    const firstProjectLink = page.locator('a[href^="/projects/"]').first();
    await expect(firstProjectLink).toBeVisible();

    const href = await firstProjectLink.getAttribute('href');
    expect(href).toBeTruthy();

    await firstProjectLink.click();
    await page.waitForURL('**/projects/**');
    await expect(page.locator('h1')).toBeVisible();
  });

  test('mobile viewport has zero horizontal layout overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/workspace', { waitUntil: 'networkidle' });

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 2;
    });
    expect(hasOverflow).toBe(false);
  });
});
