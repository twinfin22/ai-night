import { expect, test } from '@playwright/test';

test('A lesson preparation keeps the choices accessible and requires both selections', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/tutorials/day-01/');

  const preparation = page.locator('[data-preflight]');
  const start = preparation.locator('[data-start]');
  await expect(preparation).toBeVisible();
  await expect(start).toBeDisabled();
  const spacing = await preparation.evaluate((card) => {
    const cardBox = card.getBoundingClientRect();
    const headingBox = card.querySelector('h1')!.getBoundingClientRect();
    const choices = Array.from(card.querySelectorAll('.one-action__agent-card'), (choice) => {
      const rect = choice.getBoundingClientRect();
      return { left: rect.left, right: rect.right, height: rect.height };
    });
    return { left: cardBox.left, right: cardBox.right, headingLeft: headingBox.left, choices };
  });
  expect(spacing.headingLeft).toBeGreaterThanOrEqual(spacing.left);
  expect(spacing.choices).toHaveLength(4);
  for (const choice of spacing.choices) {
    expect(choice.left).toBeGreaterThanOrEqual(spacing.left);
    expect(choice.right).toBeLessThanOrEqual(spacing.right + 1);
    expect(choice.height).toBeGreaterThanOrEqual(44);
  }
  await page.getByRole('radio', { name: /Codex/ }).check();
  await expect(start).toBeDisabled();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await expect(start).toBeEnabled();
});

const viewports = [320, 390, 740, 741, 768, 950, 951, 1280, 1440].map(width => ({
  width,
  height: width === 1280 ? 720 : width <= 390 ? 844 : 900,
}));

for (const viewport of viewports) {
  test(`A guide and reference contract at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/tutorials/day-01/');
    await page.getByRole('radio', { name: /Codex/ }).check();
    await page.getByRole('radio', { name: 'macOS' }).check();
    await page.getByRole('button', { name: '수업 시작' }).click();
    await expect(page.locator('[data-coach]')).toBeVisible();
    await expect(page.locator('[data-visual]')).toBeVisible();
    await expect(page.locator('[data-visual] :is(button,a,input,textarea,select,summary):not([data-image-open])')).toHaveCount(0);
    await expect(page.locator('[data-lesson] :is(button,a,input,textarea,select,summary):not([data-coach] *):not([data-image-open])')).toHaveCount(0);

    const result = await page.evaluate(() => {
      const coach = document.querySelector<HTMLElement>('[data-coach]')!;
      const guide = document.querySelector<HTMLElement>('[data-guide]')!;
      const visual = document.querySelector<HTMLElement>('[data-visual]')!;
      const support = document.querySelector<HTMLElement>('[data-support]')!;
      const next = document.querySelector<HTMLElement>('[data-next]')!;
      const footer = next.closest('footer')!;
      const bounds = (element: HTMLElement) => element.getBoundingClientRect().toJSON();
      return {
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        visualInCoach: coach.contains(visual),
        coach: bounds(coach),
        guide: bounds(guide),
        visual: bounds(visual),
        support: bounds(support),
        footer: bounds(footer),
        next: bounds(next),
      };
    });

    expect(result.overflow).toBe(0);
    expect(result.next.height).toBeGreaterThanOrEqual(52);
    expect(result.next.width).toBeGreaterThanOrEqual(44);
    const bodyWidth = Math.min(viewport.width * 0.9, 1410);
    expect(Math.abs(result.coach.width - bodyWidth)).toBeLessThanOrEqual(2);

    if (viewport.width > 740) {
      const [guideRatio, gapRatio, visualRatio] = viewport.width <= 950 ? [0.42, 0.04, 0.54] : [0.39, 0.06, 0.55];
      expect(Math.abs(result.guide.width / result.coach.width - guideRatio)).toBeLessThanOrEqual(0.015);
      expect(Math.abs((result.visual.left - result.guide.right) / result.coach.width - gapRatio)).toBeLessThanOrEqual(0.015);
      expect(Math.abs(result.visual.width / result.coach.width - visualRatio)).toBeLessThanOrEqual(0.015);
      expect(Math.abs(result.guide.top - result.visual.top)).toBeLessThanOrEqual(2);
    } else {
      expect(Math.abs(result.guide.width - result.coach.width)).toBeLessThanOrEqual(2);
      expect(Math.abs(result.visual.width - result.coach.width)).toBeLessThanOrEqual(2);
      expect(result.guide.bottom).toBeLessThanOrEqual(result.visual.top + 1);
      expect(result.visual.bottom).toBeLessThanOrEqual(result.support.top + 1);
      expect(result.support.top).toBeLessThanOrEqual(result.footer.top + 1);
    }
    expect(result.visualInCoach).toBe(true);
    await expect(page.getByText(/자동 저장|지금 할 일 ·|화면을 확인했어요|공식 페이지를 확인했습니다|이 행동을 마쳤습니다|스크린샷 크게 보기/)).toHaveCount(0);
    await page.locator('[data-next]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-next]')).toBeInViewport();
    await page.locator('[data-next]').click();
    await expect(page.locator('[data-progress-label]')).toContainText('2 /');
  });
}

test('a long prompt remains readable at 1280×720 and the next step is reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.addInitScript(() => {
    localStorage.setItem('ainight.version', '5');
    localStorage.setItem('ainight.app', 'codex');
    localStorage.setItem('ainight.os', 'macos');
    localStorage.setItem('ainight.position', JSON.stringify({ '1.codex': 'd01-first-prompt' }));
  });
  await page.goto('/tutorials/day-01/');
  const visual = page.locator('[data-visual]');
  await expect(visual).toHaveAttribute('data-view', 'PROMPT');
  const copy = page.getByRole('button', { name: '복사하기' });
  await copy.scrollIntoViewIfNeeded();
  await expect(copy).toBeInViewport();
  const next = page.locator('[data-next]');
  await next.scrollIntoViewIfNeeded();
  await expect(next).toBeInViewport();
  await next.click();
  await expect(visual).not.toHaveAttribute('data-view', 'PROMPT');
});

test('the 200% desktop zoom equivalent preserves reflow and access to next', async ({ browser }) => {
  // At 200% browser zoom, a 1440px desktop exposes a 720 CSS-pixel viewport.
  const context = await browser.newContext({ viewport: { width: 720, height: 450 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:49321/tutorials/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('[data-next-link]').click();
  await page.getByRole('radio', { name: /Codex/ }).check();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await page.locator('[data-start]').click();
  const guide = await page.locator('[data-guide]').boundingBox();
  const visual = await page.locator('[data-visual]').boundingBox();
  expect(guide!.y + guide!.height).toBeLessThanOrEqual(visual!.y + 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator('[data-next]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-next]')).toBeInViewport();
  await page.locator('[data-next]').click();
  await expect(page.locator('[data-progress-label]')).toContainText('2 /');
  await context.close();
});
