import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { staticRoutes } from './routes';

/** Toutes les routes : liste statique + URL du sitemap généré par le build. */
async function allRoutes(page: Page): Promise<string[]> {
  const res = await page.request.get('/sitemap-0.xml');
  const fromSitemap = res.ok()
    ? [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
    : [];
  return [...new Set([...staticRoutes, ...fromSitemap])];
}

test('chaque route : 200, un seul H1, title et meta description, zéro violation axe sérieuse', async ({ page }) => {
  const routes = await allRoutes(page);
  expect(routes.length).toBeGreaterThan(0);
  for (const route of routes) {
    await test.step(route, async () => {
      const response = await page.goto(route);
      expect(response?.status(), `${route} doit répondre 200`).toBe(200);
      await expect(page.locator('h1'), `${route} : un seul H1`).toHaveCount(1);
      const title = await page.title();
      expect(title.length, `${route} : title présent`).toBeGreaterThan(0);
      expect(title.length, `${route} : title ≤ 70 caractères (avec nom du site)`).toBeLessThanOrEqual(70);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.length ?? 0, `${route} : meta description présente`).toBeGreaterThan(0);
      expect(description?.length ?? 0, `${route} : meta description ≤ 160 caractères`).toBeLessThanOrEqual(160);
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id} (${v.nodes.length})`), `${route} : violations axe`).toEqual([]);
      // Pas de débordement horizontal (responsive)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, `${route} : pas de défilement horizontal`).toBe(false);
    });
  }
});

test('liens internes : aucun 404', async ({ page }) => {
  const routes = await allRoutes(page);
  const checked = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!));
    for (const href of hrefs) {
      const path = href.split('#')[0] || '/';
      if (checked.has(path)) continue;
      checked.add(path);
      const res = await page.request.get(path);
      expect(res.status(), `lien ${href} trouvé sur ${route}`).toBeLessThan(400);
    }
  }
});

test('page 404 personnalisée et non indexée', async ({ page }) => {
  const res = await page.goto('/cette-page-n-existe-pas');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page introuvable');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('lien d\'évitement et navigation clavier du menu', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  const toggle = page.locator('.menu-toggle');
  if (await toggle.isVisible()) {
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#nav-principale a').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  } else {
    await expect(page.locator('#nav-principale a').first()).toBeVisible();
  }
  // Capture de référence pour la revue visuelle (jointe au rapport HTML)
  await testInfo.attach(`accueil-${testInfo.project.name}`, { body: await page.screenshot({ fullPage: true }), contentType: 'image/png' });
});

test('robots.txt et sitemap', async ({ page }) => {
  const robots = await page.request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain('Sitemap:');
  const sitemap = await page.request.get('/sitemap-index.xml');
  expect(sitemap.ok()).toBe(true);
});
