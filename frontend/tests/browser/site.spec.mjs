import { readFile } from 'node:fs/promises';
import { test as base, expect } from '@playwright/test';

const origin = 'http://127.0.0.1:4173';
const storageKey = 'eminwux-cookie-consent-v1';
const analyticsHost = 'https://www.googletagmanager.com/**';
const thumbnail = await readFile(new URL('../../public/og-default.png', import.meta.url));
const terminal = (page) => page.getByTestId('identity-terminal');
const consent = (page) => page.getByTestId('cookie-consent-dialog');
const reject = (page) => page.getByTestId('cookie-consent-reject').click();
const accept = (page) => page.getByTestId('cookie-consent-accept').click();

const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && /hydration|Minified React error #\d+/.test(message.text())) {
        errors.push(message.text());
      }
    });
    page.on('response', (response) => {
      if (new URL(response.url()).origin === origin && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    page.on('requestfailed', (request) => {
      const error = request.failure()?.errorText ?? '';
      if (new URL(request.url()).origin === origin && !/cancel|abort|interrupted/i.test(error)) {
        errors.push(`${error} ${request.url()}`);
      }
    });

    // Exercise first-party behavior with predictable responses from third-party hosts.
    await page.route((url) => url.origin !== origin, (route) => route.abort());
    await page.route('https://i.ytimg.com/**', (route) =>
      route.fulfill({ body: thumbnail, contentType: 'image/png' }));
    await use(page);
    expect(errors).toEqual([]);
  },
});

test('homepage hydrates, waits for consent, and plays, skips and replays the terminal', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Emiliano');
  await expect(consent(page)).toBeVisible();
  await expect(terminal(page)).toHaveAttribute('data-mode', 'waiting');

  await reject(page);
  await expect(terminal(page)).toHaveAttribute('data-mode', 'playing');
  await expect(terminal(page)).toHaveAttribute('data-step', /^[1-5]$/);
  await page.getByTestId('identity-skip').click();
  await expect(terminal(page)).toHaveAttribute('data-step', '8');

  await page.getByTestId('identity-replay').click();
  await expect(terminal(page)).toHaveAttribute('data-mode', 'playing');
  await expect(terminal(page)).toHaveAttribute('data-mode', 'final', { timeout: 15_000 });
  await expect(terminal(page).locator('.identity-name')).toHaveText('eminwux');
  await page.reload();
  await expect(terminal(page)).toHaveAttribute('data-ready', 'true');
  await expect(terminal(page)).toHaveAttribute('data-mode', 'final');
});

test('consent persists and restores scroll, and opt-in gates the original analytics event', async ({ page }) => {
  await page.route(analyticsHost, (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await page.goto('/contact/');
  await expect(consent(page)).toBeVisible();
  expect(await page.evaluate(() => window.gtag)).toBeUndefined();
  const analytics = page.waitForRequest(analyticsHost);
  await accept(page);
  await analytics;
  await expect(consent(page)).toBeHidden();
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), storageKey)).toBe('accepted');
  await page.goto('/');
  await expect(consent(page)).toBeHidden();
  await expect(page.locator('html')).toHaveAttribute('data-analytics-enabled', 'true');

  const trackedLink = page.locator('a[data-analytics="youtube_video_click"]').first();
  // Observe the delegated click event without leaving the document that recorded it.
  await trackedLink.evaluate((link) => {
    window.addEventListener('click', (event) => event.preventDefault(), { once: true });
    link.click();
  });
  const events = await page.evaluate(() => window.dataLayer.map((event) => Array.from(event)));
  expect(events).toContainEqual(['event', 'youtube_video_click', expect.objectContaining({
    video_id: expect.any(String),
    destination_url: expect.stringContaining('/video/'),
  })]);

  const start = await page.evaluate(() => {
    window.scrollTo(0, 900);
    return window.scrollY;
  });
  expect(start).toBeGreaterThan(0);
  await page.getByTestId('cookie-consent-settings').click();
  await expect(consent(page)).toBeVisible();
  await expect(page.locator('body')).toHaveCSS('position', 'fixed');
  await reject(page);
  await expect(consent(page)).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(start);
  await expect.poll(() => page.evaluate((key) => localStorage.getItem(key), storageKey)).toBe('rejected');
  await page.reload();
  await expect(consent(page)).toBeHidden();
  await expect(page.locator('html')).not.toHaveAttribute('data-analytics-enabled', 'true');
  expect(await page.evaluate(() => window['ga-disable-G-Z1B7WDPT3W'])).toBe(true);
});

test('dialog fallback works with missing native support and restricted local storage', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: undefined });
  });
  await page.goto('/es/');
  await expect(consent(page)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Tus ajustes de privacidad' })).toBeVisible();
  await expect(terminal(page)).toHaveAttribute('data-mode', 'waiting');
  await reject(page);
  await expect(terminal(page)).toHaveAttribute('data-mode', 'playing');
  await page.reload();
  await expect(consent(page)).toBeHidden();
  await expect(page.locator('html')).not.toHaveClass(/cookie-dialog-open/);
});

test('all browser storage and analytics may fail without blocking the site', async ({ page }) => {
  await page.addInitScript(() => {
    for (const name of ['localStorage', 'sessionStorage']) {
      Object.defineProperty(window, name, { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    }
  });
  await page.goto('/');
  const blocked = page.waitForEvent('requestfailed', { predicate: (request) => request.url().includes('googletagmanager.com') });
  await accept(page);
  await blocked;
  await expect(consent(page)).toBeHidden();
  await expect(terminal(page)).toHaveAttribute('data-mode', 'playing');
  await expect(page.locator('html')).not.toHaveClass(/cookie-dialog-open/);
  await page.getByTestId('lang-es').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
  await reject(page);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('restoring a document preserves a newer choice when storage writes are blocked', async ({ page }) => {
  await page.route(analyticsHost, (route) => route.fulfill({ contentType: 'application/javascript', body: '' }));
  await page.addInitScript((key) => {
    localStorage.setItem(key, 'accepted');
    Storage.prototype.setItem = () => { throw new DOMException('Blocked', 'SecurityError'); };
  }, storageKey);
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-analytics-enabled', 'true');
  await page.getByTestId('cookie-consent-settings').click();
  await reject(page);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expect(page.locator('html')).not.toHaveAttribute('data-analytics-enabled', 'true');
  expect(await page.evaluate(() => window['ga-disable-G-Z1B7WDPT3W'])).toBe(true);
});

test('language links, sticky navigation, and history work on desktop and mobile', async ({ page }) => {
  await page.goto('/');
  await reject(page);
  const menu = page.locator('.nav-mobile');
  const mobile = await menu.isVisible();
  if (mobile) await menu.locator('summary').click();
  await page.getByTestId(mobile ? 'nav-projects-mobile' : 'nav-projects').click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Open-source projects');
  await page.getByTestId('lang-es').click();
  await expect(page).toHaveURL(/\/es\/projects\//);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proyectos de código abierto');
  await expect(page.getByTestId('lang-es')).toHaveAttribute('aria-current', 'true');

  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goBack();
  await expect(page).toHaveURL(`${origin}/`);
  if (mobile) await expect(menu).not.toHaveAttribute('open');
  await page.goForward();
  await expect(page).toHaveURL(/\/projects\/$/);
  await page.goForward();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
  await expect(consent(page)).toBeHidden();
  const header = page.locator('.site-nav');
  for (const offset of [300, 600]) {
    await page.evaluate((y) => window.scrollTo(0, y), offset);
    // Mobile WebKit can report the sticky edge relative to the shifted visual viewport.
    await expect.poll(() => header.evaluate((nav) =>
      Math.abs(nav.getBoundingClientRect().top + (window.visualViewport?.offsetTop ?? 0))
    )).toBeLessThanOrEqual(1);
    await expect(page.getByTestId('lang-es')).toBeInViewport({ ratio: 1 });
  }
  if (mobile) {
    await expect(menu.locator('summary')).toBeInViewport({ ratio: 1 });
    await menu.locator('summary').click();
    await expect(page.getByTestId('nav-projects-mobile')).toBeVisible();
  }
});

test('thumbnails load without React and fall back when the image host fails', async ({ page }) => {
  // An intentionally inert module response isolates the static card from its React island.
  await page.route('**/_astro/HomeIsland.*.js', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: 'export default null' }));
  // Prevent hydration from touching the server-rendered card in this test.
  await page.route('**/_astro/client.*.js', (route) => route.fulfill({
    contentType: 'application/javascript',
    body: 'export default () => () => {}',
  }));
  const firstVideo = 'RJYe_uRVJi4';
  let attempts = 0;
  await page.route(new RegExp(`^https://i\\.ytimg\\.com/vi/${firstVideo}/`), (route) => {
    attempts += 1;
    return route.abort();
  });
  await page.goto('/');
  await reject(page);
  await expect(terminal(page)).toHaveAttribute('data-ready', 'false');
  await expect(terminal(page).locator('.identity-stage')).toBeVisible();

  const first = page.locator(`a[data-video-id="${firstVideo}"] .thumb img`);
  await first.scrollIntoViewIfNeeded();
  await expect(first).toBeVisible();
  await expect(first).toHaveAttribute('src', '/video-thumbnail-fallback.jpg');
  await expect.poll(() => first.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  expect(attempts).toBe(2);

  const second = page.locator('a[data-video-id="Kqbg1xHZbuw"] .thumb img');
  await second.scrollIntoViewIfNeeded();
  await expect(second).toBeVisible();
  await expect.poll(() => second.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(second).toHaveAttribute('src', /^https:\/\/i\.ytimg\.com/);
});

test('Pagefind searches both indexes and opens results', async ({ page }) => {
  for (const [path, slug, label] of [
    ['/blog/', 'chroot-false-root', 'Search articles'],
    ['/es/blog/', 'chroot-raiz-falsa', 'Buscar artículos'],
  ]) {
    await page.goto(path);
    if (await consent(page).isVisible()) await reject(page);
    const search = page.getByRole('searchbox', { name: label });
    await search.fill('chroot');
    const result = page.locator(`#blog-search-results a[href="/blog/${slug}/"]`);
    await expect(result).toBeVisible();
    await result.click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText('chroot');
    await page.goBack();
    if (await search.inputValue()) await expect(result).toBeVisible();
  }
});

test('Pagefind runtime errors leave the bilingual archive usable', async ({ page }) => {
  await page.route('**/_pagefind/pagefind.js', (route) => route.fulfill({
    contentType: 'application/javascript',
    body: 'export function options() {} export async function search() { throw new Error("Index unavailable"); }',
  }));
  await page.goto('/es/blog/');
  await reject(page);
  await page.getByRole('searchbox').fill('chroot');
  await expect(page.locator('#blog-search-results')).toHaveText(/La búsqueda no está disponible/);
  await expect(page.locator('main a[href="/blog/chroot-raiz-falsa/"]').first()).toBeVisible();
});

test('English and Spanish pages stay within the viewport across breakpoints', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/', '/es/', '/talks/', '/es/blog/', '/blog/chroot-false-root/']) {
    await page.goto(path);
    if (await consent(page).isVisible()) await reject(page);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await expect.poll(() => page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth
      ), { message: `Horizontal overflow on ${path} at ${width}px` }).toBeLessThanOrEqual(1);
    }
  }
});

test('short viewports and browsers without newer sizing units retain usable controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 260 });
  await page.route('**/_astro/*.css', async (route) => {
    const response = await route.fetch();
    // Invalid units simulate a browser that cannot evaluate these CSS features.
    const body = (await response.text()).replace(/(cqi|dvh)\b/g, 'unsupportedunit');
    await route.fulfill({ response, body });
  });
  await page.goto('/');
  await expect(consent(page)).toBeVisible();
  await reject(page);
  const name = terminal(page).locator('.identity-name');
  expect(await name.evaluate((line) => parseFloat(getComputedStyle(line).fontSize))).toBeGreaterThan(40);
  await expect(page.locator('html')).not.toHaveClass(/cookie-dialog-open/);
  await page.locator('.nav-mobile summary').click();
  const menu = page.locator('.nav-mobile nav');
  expect(await menu.evaluate((nav) => parseFloat(getComputedStyle(nav).maxHeight))).toBeCloseTo(194);
  await expect(page.getByTestId('nav-projects-mobile')).toBeVisible();
});
