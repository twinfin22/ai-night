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

test('a new learner can choose an app and OS and start at 390×844', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tutorials/day-01/');
  const cards = page.locator('[data-preflight] label');
  await expect(cards).toHaveCount(4);
  for (const card of await cards.all()) await expect(card).toBeInViewport({ ratio: 1 });
  await page.getByRole('radio', { name: /Claude/ }).check();
  await page.getByRole('radio', { name: 'Windows' }).check();
  await expect(page.locator('[data-start]')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-start]')).toBeEnabled();
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(844);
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
    await expect(page.locator('[data-visual] :is(button,a,input,textarea,select,summary):not([data-image-open], .visual-focus summary)')).toHaveCount(0);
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
  const copy = page.getByRole('button', { name: '프롬프트 복사' });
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

for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
  test(`lesson controls stay anchored through installation, prompts and reflection at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/tutorials/');
    await page.evaluate(() => {
      localStorage.setItem('ainight.version', '5');
      localStorage.setItem('ainight.app', 'claude');
      localStorage.setItem('ainight.os', 'windows');
    });
    const first = new Map<string, { x: number, y: number }>();
    for (const id of ['d01-start', 'd01-claude-download', 'd01-claude-open-folder', 'd01-first-prompt', 'd03-retro']) {
      const day = id.slice(1, 3);
      await page.evaluate(({ day, id }) => {
        localStorage.setItem('ainight.position', JSON.stringify({ [Number(day) + '.claude']: id }));
      }, { day, id });
      await page.goto(`/tutorials/day-${day}/`);
      await expect(page.locator('[data-lesson]')).toHaveAttribute('data-step-id', id);
      await page.evaluate(async () => { await document.fonts.ready; });
      for (const selector of ['[data-help]', '[data-progress]', '[data-prev]', '[data-next]']) {
        const rect = await page.locator(selector).boundingBox();
        expect(rect).toBeTruthy();
        const origin = first.get(selector) ?? rect!;
        first.set(selector, origin);
        expect(Math.abs(rect!.x - origin.x)).toBeLessThanOrEqual(1);
        expect(Math.abs(rect!.y - origin.y)).toBeLessThanOrEqual(1);
        expect(rect!.y).toBeGreaterThanOrEqual(0);
        expect(rect!.y + rect!.height).toBeLessThanOrEqual(viewport.height);
        expect(rect!.x + rect!.width).toBeLessThanOrEqual(viewport.width);
      }
      if (id.endsWith('download')) await expect(page.locator('[data-guide-content] .guide-links a')).toBeVisible();
      if (id.endsWith('folder') || id.endsWith('prompt') || id.endsWith('retro')) {
        await expect(page.locator('[data-visual] .visual-prompt [data-copy]')).toHaveCount(1);
        await expect(page.locator('[data-support-details] [data-copy]')).toHaveCount(0);
      }
    }
  });
}

test('expanding the lesson outline by keyboard keeps navigation visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/tutorials/day-01/');
  await page.getByRole('radio', { name: /Claude/ }).check();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await page.locator('[data-start]').click();
  const toggle = page.locator('.visual-focus summary');
  const timeline = page.locator('[data-timeline]');
  await expect(timeline).toBeHidden();
  await toggle.focus();
  await toggle.press('Enter');
  await expect(timeline).toBeVisible();
  await expect(page.locator('[data-next]')).toBeInViewport();
  await toggle.press('Enter');
  await expect(timeline).toBeHidden();
  await expect(toggle).toBeFocused();
});

for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
  for (const [app, os, branch] of [['claude', 'macos', 0], ['codex', 'windows', 1]] as const) {
    test(`20 lessons at ${viewport.width}px keep actions clear for ${app} / ${os}`, async ({ page, context }) => {
      test.setTimeout(180_000);
      await page.setViewportSize(viewport);
      await context.grantPermissions(['clipboard-write', 'clipboard-read']);
      await page.addInitScript(({ app, os }) => {
        localStorage.setItem('ainight.app', app);
        localStorage.setItem('ainight.os', os);
      }, { app, os });
      const initial = new Map<string, { x: number; y: number }>();
      const lesson = page.locator('[data-lesson]');
      const next = lesson.locator('[data-next]');
      const seen = new Set<string>();
      const measure = async (step: string) => {
        const result = await lesson.evaluate(root => {
          const body = root.querySelector<HTMLElement>('[data-lesson-body]')!;
          const block = body.getBoundingClientRect();
          const issues: string[] = [];
          if (document.documentElement.scrollHeight > innerHeight + 1 || document.documentElement.scrollWidth > innerWidth + 1) issues.push('document overflow');
          if (body.scrollHeight > body.clientHeight + 1 || body.scrollWidth > body.clientWidth + 1) issues.push('body overflow');
          const controls = ['[data-prev]', '[data-next]', '[data-help]', '[data-progress]'].map(selector => {
            const element = root.querySelector<HTMLElement>(selector)!;
            const rect = element.getBoundingClientRect();
            if (rect.top < 0 || rect.left < 0 || rect.bottom > innerHeight + 1 || rect.right > innerWidth + 1 ||
                !element.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))) issues.push(selector);
            return { selector, x: rect.x, y: rect.y };
          });
          const required = '[data-title], [data-description], [data-action], [data-guide-content] :is(a, button, label), [data-copy], [data-copy-feedback], [data-visual] p mark, [data-visual] img';
          for (const element of body.querySelectorAll<HTMLElement>(required)) {
            if (!element.getClientRects().length) continue;
            const rect = element.getBoundingClientRect();
            for (let parent = element.parentElement; parent; parent = parent.parentElement) {
              const clip = parent.getBoundingClientRect();
              if (parent === body || getComputedStyle(parent).overflowY !== 'visible') {
                if (rect.top < clip.top - 1 || rect.bottom > clip.bottom + 1 ||
                    rect.left < clip.left - 1 || rect.right > clip.right + 1) issues.push('clipped ' + element.outerHTML.slice(0, 72));
              }
              if (parent === body) break;
            }
            if (rect.top < block.top - 1 || rect.bottom > block.bottom + 1 ||
                element.clientHeight && element.scrollHeight > element.clientHeight + 1) issues.push('cropped ' + element.tagName);
          }
          return { controls, issues };
        });
        expect(result.issues, step).toEqual([]);
        for (const { selector, x, y } of result.controls) {
          const origin = initial.get(selector) ?? { x, y };
          initial.set(selector, origin);
          expect(Math.abs(x - origin.x), step + selector).toBeLessThanOrEqual(1);
          expect(Math.abs(y - origin.y), step + selector).toBeLessThanOrEqual(1);
        }
      };
      for (let day = 1; day <= 20; day++) {
        await page.goto(`/tutorials/day-${String(day).padStart(2, '0')}/`);
        await expect(lesson).toBeVisible();
        await page.evaluate(() => document.fonts.ready);
        while (true) {
          const step = (await lesson.getAttribute('data-step-id'))!;
          expect(step).toMatch(new RegExp(`^d${String(day).padStart(2, '0')}-`));
          expect(seen.has(step), step).toBe(false);
          seen.add(step);
          await lesson.evaluate(root => Promise.all([...root.querySelectorAll('img')].map(image => image.decode())));
          await measure(step);
          if (await next.isDisabled()) {
            await lesson.locator('[data-guide-content] input[type="radio"]').nth(branch).check();
            await expect(next).toBeEnabled();
            await measure(step + ' selected');
          }
          if (await lesson.locator('[data-copy]').count()) {
            await lesson.locator('[data-copy]').click();
            await expect(lesson.locator('[data-copy-feedback]')).toHaveAttribute('data-state', 'success');
            await measure(step + ' copied');
          }
          if ((await next.innerText()).includes('수업 완료')) break;
          await next.click();
        }
      }
    });
  }
}
