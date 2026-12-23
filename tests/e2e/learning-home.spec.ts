import { expect, test } from '@playwright/test';

test('수업을 열기 전에는 계속 첫 화면을 보여요', async ({ page, context }) => {
  await page.goto('/');
  const curriculum = page.getByRole('list', { name: '4주 커리큘럼' });
  await expect(curriculum).toBeVisible();
  await expect(curriculum.getByRole('listitem')).toHaveCount(4);
  await expect(curriculum.getByRole('heading')).toHaveText([
    'AI 처음 시작하기',
    '문서와 홈페이지 만들기',
    '반복하는 업무 자동화하기',
    '내 사업에 맞게 AI 쓰기',
  ]);
  await expect(page.locator('#modules')).not.toContainText('실습 예시');
  await expect(page.locator('[data-next-link]')).toHaveText('튜토리얼 보기');
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/');
  await page.locator('[data-next-link]').click();
  await page.reload();
  await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'new');
  await expect(page.locator('[data-progress-bar]')).toBeHidden();
  await expect(page.locator('[data-next-link]')).toHaveText('1일차 시작하기');
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  await expect(page.locator('.tutorials-hero')).not.toContainText(/4주 과정|준비물|사용 도구|0일 완료/);
  expect(await context.cookies()).toEqual([]);
  await page.goto('/');
  await expect(curriculum.getByRole('listitem')).toHaveCount(4);
  await expect(curriculum).toBeVisible();
  await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'new');
});

test('앱 선택과 빈 저장 기록만으로는 이어보기를 보여주지 않아요', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('ainight.version', '5');
    localStorage.setItem('ainight.app', 'codex');
    localStorage.setItem('ainight.position', '{}');
  });
  for (const route of ['/', '/tutorials/']) {
    await page.goto(route);
    await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'new');
  }
});

const states = [
  { name: 'partial', done: [1, 2], label: '다음 수업 시작하기', href: '/tutorials/day-03/' },
  { name: 'active', done: [1], last: 3, position: { '3.common': 'd03-start' }, label: '이어서 공부하기', href: '/tutorials/day-03/' },
  { name: 'complete', done: Array.from({ length: 20 }, (_, i) => i + 1), label: '전체 수업 다시 보기', href: '#lessons' },
];
for (const state of states) {
  test(`home opens the list for ${state.name} learners and list preserves progress`, async ({ page }) => {
    await page.addInitScript((state) => {
      localStorage.setItem('ainight.version', '5');
      localStorage.setItem('ainight.done', JSON.stringify(state.done));
      if (state.last) localStorage.setItem('ainight.last', String(state.last));
      if (state.position) localStorage.setItem('ainight.position', JSON.stringify(state.position));
    }, state);
    await page.goto('/');
    await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', state.name);
    const curriculum = page.locator('#modules ol[aria-label="4주 커리큘럼"]');
    await expect(curriculum).toHaveCount(1);
    await expect(curriculum).toBeHidden();
    const homeLink = page.locator('[data-next-link]');
    await expect(homeLink).toHaveText('튜토리얼 바로가기');
    await expect(homeLink).toHaveAttribute('href', '/tutorials/');
    await homeLink.click();
    await expect(page).toHaveURL(/\/tutorials\/$/);
    await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', state.name);
    await expect(page.locator('[data-next-link]')).toHaveText(state.label);
    await expect(page.locator('[data-next-link]')).toHaveAttribute('href', state.href);
    await expect(page.locator('[data-progress-bar]')).toBeVisible();
    await expect(page.locator('[data-restart-link]')).toHaveAttribute('href', '/tutorials/day-01/');
    await expect(page.getByRole('link', { name: '전체 수업 보기', exact: true })).toHaveAttribute('href', '#lessons');
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.done')!))).toEqual(state.done);
    if (state.name === 'complete') {
      await expect(page.getByRole('heading', { name: '수업을 모두 마쳤어요' })).toBeVisible();
    } else {
      await expect(page.locator('[data-next-title]')).toContainText('3일차.');
    }
  });
}

test('storage denial preserves navigation and explains unavailable persistence', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Blocked', 'SecurityError'); } }));
  await page.goto('/');
  await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'unavailable');
  const curriculum = page.getByRole('list', { name: '4주 커리큘럼' });
  await expect(curriculum).toBeVisible();
  await expect(curriculum.getByRole('listitem')).toHaveCount(4);
  await expect(page.locator('[data-storage-note]')).toContainText('진도를 저장할 수 없어요. 수업은 계속 들을 수 있어요.');
  await page.locator('[data-next-link]').click();
  await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'unavailable');
  await expect(page.locator('[data-storage-note]')).toContainText('진도를 저장할 수 없어요. 수업은 계속 들을 수 있어요.');
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  await page.locator('[data-next-link]').click();
  await page.getByRole('radio', { name: /Codex/ }).check();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await page.getByRole('button', { name: '수업 시작' }).click();
  await expect(page.locator('[data-one-action]')).toBeVisible();
  await page.getByRole('button', { name: '도움이 필요해요' }).click();
  await expect(page.getByRole('dialog', { name: '어디서 막혔나요?' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('홈 순서와 메뉴', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: '주 메뉴' });
  await expect(nav.getByRole('link')).toHaveText(['튜토리얼', '현장 사례', '문의하기']);
  await expect(page.locator('.site-header__brand img')).toHaveAttribute('src', '/favicon.svg');
  await expect(page.locator('.site-header__brand')).toHaveText('');
  expect(await page.locator('main > section').evaluateAll(nodes => nodes.map(n => n.id)))
    .toEqual(['hero', 'modules', 'outputs', 'studio', 'voices', 'form']);
  await expect(page.locator('#hero img')).toHaveAttribute('src', '/assets/photo_2026-05-29_18-47-27.jpg');
  await expect(page.locator('#studio #expertise')).toHaveCount(1);
  await expect(page.locator('#voices blockquote')).toHaveCount(4);
  await nav.getByRole('link', { name: '현장 사례' }).click();
  await expect(page).toHaveURL(/\/#studio$/);
  await expect.poll(() => page.locator('#studio').evaluate(el =>
    el.getBoundingClientRect().top >= document.querySelector('.site-header')!.getBoundingClientRect().bottom - 1
  )).toBe(true);
});

test('common navigation and responsive layout stay usable on both entry pages', async ({ page }) => {
  for (const width of [360, 390, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/', '/tutorials/']) {
      await page.goto(route);
      const menu = page.getByRole('navigation', { name: '주 메뉴' });
      await expect(menu.getByRole('link')).toHaveText(['튜토리얼', '현장 사례', '문의하기']);
      await expect(page.getByRole('link', { name: 'AI 야학 홈', exact: true })).toHaveAttribute('href', '/');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.ai-night.study${route}`);
      for (const link of await menu.getByRole('link').all()) {
        const box = await link.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width);
      }
    }
  }
});

test('legacy anchors open the relocated sections on the home page', async ({ page }) => {
  for (const anchor of ['#form', '#voices', '#expertise', '#difference', '#outputs', '#studio', '#modules']) {
    await page.goto('/' + anchor);
    expect(new URL(page.url()).pathname).toBe('/');
    expect(new URL(page.url()).hash).toBe(anchor);
    await expect(page.locator(anchor)).toBeVisible();
    await expect.poll(() => page.locator(anchor).evaluate(el => {
      const rect = el.getBoundingClientRect();
      const headerBottom = document.querySelector('.site-header')!.getBoundingClientRect().bottom;
      return rect.top >= headerBottom - 1 && rect.top < innerHeight;
    })).toBe(true);
  }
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
  await expect(page).toHaveURL(/\/tutorials\/$/);
  await expect(page.locator('[data-next-link]')).toHaveText('이어서 공부하기');
  await page.locator('[data-next-link]').click();
  await expect(page).toHaveURL(/\/tutorials\/day-01\/$/);
  await expect(page.locator('[data-visual]')).toHaveAttribute('data-view', 'WORKBENCH');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.position')!)['1.codex'])).toBe('d01-folder-macos');
});

test('first lesson and course list remain reachable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:49321/');
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/');
  await page.locator('[data-next-link]').click();
  await expect(page).toHaveURL(/\/tutorials\/$/);
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  await page.locator('[data-next-link]').click();
  await expect(page).toHaveURL(/\/tutorials\/day-01\/$/);
  await context.close();
});
