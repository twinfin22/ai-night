import { expect, test } from '@playwright/test';

const states = [
  { name: 'new', done: [], last: 0, position: {}, label: '처음 시작하기', href: '/tutorials/day-01/' },
  { name: 'partial', done: [1, 2], last: 2, position: {}, label: '다음 수업 시작하기', href: '/tutorials/day-03/' },
  { name: 'active', done: [1], last: 3, position: { '3.codex': 'd03-start' }, label: '이어서 하기', href: '/tutorials/day-03/' },
  { name: 'complete', done: Array.from({ length: 20 }, (_, i) => i + 1), last: 20, position: {}, label: '전체 수업 다시 보기', href: '/tutorials/' },
];
for (const state of states) {
  test(`home and course list agree for ${state.name} learners without clearing progress`, async ({ page }) => {
    await page.addInitScript((state) => {
      localStorage.setItem('ainight.version', '5');
      localStorage.setItem('ainight.done', JSON.stringify(state.done));
      localStorage.setItem('ainight.last', String(state.last));
      localStorage.setItem('ainight.position', JSON.stringify(state.position));
    }, state);
    for (const route of ['/', '/tutorials/']) {
      await page.goto(route);
      await expect(page.locator('[data-next-link]')).toHaveText(state.label);
      await expect(page.locator('[data-next-link]')).toHaveAttribute('href', state.href);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.done')!))).toEqual(state.done);
    }
  });
}

test('storage denial preserves navigation and explains unavailable persistence', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } }));
  for (const route of ['/', '/tutorials/']) {
    await page.goto(route);
    await expect(page.locator('[data-storage-note]')).toContainText('진도를 저장하거나 읽을 수 없습니다');
    await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  }
  expect(errors).toEqual([]);
});

test('common navigation and responsive layout stay usable on all entry pages', async ({ page }) => {
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/tutorials/', '/about/', '/contact/']) {
      await page.goto(route);
      const menu = page.getByRole('navigation', { name: '주 메뉴' });
      await expect(menu.getByRole('link')).toHaveText(['튜토리얼', 'AI 야학 소개', '문의하기']);
      await expect(page.getByRole('link', { name: 'AI 야학 홈', exact: true })).toHaveAttribute('href', '/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.ai-night.study${route}`);
    }
  }
});

test('legacy anchors navigate to the relocated content', async ({ page }) => {
  await page.goto('/#form');
  await expect(page).toHaveURL(/\/contact\/$/);
  await page.goto('/#voices');
  await expect(page).toHaveURL(/\/about\/#voices$/);
});

test('contact validates email before submitting and handles a network failure', async ({ page }) => {
  let requests = 0;
  await page.route('**/api/contact', (route) => { requests++; return route.abort(); });
  await page.goto('/contact/');
  await page.locator('.form-fallback summary').click();
  await page.locator('.contact-form button[type="submit"]').click();
  expect(requests).toBe(0);
  await page.locator('.contact-form input[name="email"]').fill('learner@example.com');
  await page.locator('.contact-form button[type="submit"]').click();
  await expect(page.locator('.contact-form__status')).toHaveAttribute('data-state', 'error');
  await expect(page.locator('.contact-form input[name="email"]')).toHaveValue('learner@example.com');
  await expect(page.getByRole('link', { name: /15분 상담 예약하기/ })).toHaveAttribute('href', 'https://calendly.com/ai-night/15min');
});

test('resume link opens the saved lesson step', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('ainight.version', '5');
    localStorage.setItem('ainight.app', 'codex');
    localStorage.setItem('ainight.os', 'macos');
    localStorage.setItem('ainight.last', '1');
    localStorage.setItem('ainight.position', JSON.stringify({ '1.codex': 'd01-folder-macos' }));
  });
  await page.goto('/');
  await page.locator('[data-next-link]').click();
  await expect(page).toHaveURL(/\/tutorials\/day-01\/$/);
  await expect(page.locator('[data-visual]')).toHaveAttribute('data-view', 'WORKBENCH');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.position')!)['1.codex'])).toBe('d01-folder-macos');
});

test('first lesson and course list remain reachable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:49321/');
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  await expect(page.locator('.learning-hero__browse')).toHaveAttribute('href', '/tutorials/');
  await context.close();
});
