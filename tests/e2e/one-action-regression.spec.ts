import { expect, test } from '@playwright/test';

for (const sample of [
  { day: 1, key: '1.codex', page: 'd01-start', view: 'FOCUS' },
  { day: 1, key: '1.codex', page: 'd01-folder-macos', view: 'WORKBENCH' },
  { day: 1, key: '1.codex', page: 'd01-codex-download', view: 'SPOTLIGHT' },
  { day: 1, key: '1.codex', page: 'd01-first-prompt', view: 'PROMPT' },
  { day: 2, key: '2.codex', page: 'd02-review', view: 'COMPARISON' },
  { day: 3, key: '3.codex', page: 'd03-retro', view: 'WORKBOOK' },
]) {
  test(`${sample.view} keeps the visual read-only except image enlargement`, async ({ page }) => {
    await page.addInitScript((state) => {
      localStorage.setItem('ainight.version', '5');
      localStorage.setItem('ainight.app', 'codex');
      localStorage.setItem('ainight.os', 'macos');
      localStorage.setItem('ainight.position', JSON.stringify({ [state.key]: state.page }));
    }, sample);
    await page.goto(`/tutorials/day-${String(sample.day).padStart(2, '0')}/`);
    await expect(page.locator('[data-visual]')).toHaveAttribute('data-view', sample.view);
    await expect(page.locator('[data-visual] button:not([data-image-open]), [data-visual] a, [data-visual] input, [data-visual] textarea, [data-visual] select, [data-visual] summary')).toHaveCount(0);
    await expect(page.locator('[data-lesson] :is(button,a,input,textarea,select,summary):not([data-coach] *):not([data-image-open])')).toHaveCount(0);
  });
}

test('all 20 one-action routes open a usable lesson', async ({ page }) => {
  for (let day = 1; day <= 20; day += 1) {
    await page.goto(`/tutorials/day-${String(day).padStart(2, '0')}/`);
    const chooser = page.locator('[data-preflight]');
    if (await chooser.isVisible()) {
      await page.getByRole('radio', { name: /Codex/ }).check();
      await page.getByRole('radio', { name: 'macOS' }).check();
      await page.getByRole('button', { name: '수업 시작' }).click();
    }
    await expect(page.locator('[data-lesson]')).toBeVisible();
    await expect(page.locator('[data-title]')).not.toBeEmpty();
    await expect(page.getByRole('button', { name: /다음|수업 완료/ })).toBeVisible();
  }
});

test('technical details and downloads stay in the coach immediately above navigation', async ({ page }) => {
  await page.goto('/tutorials/day-13/');
  await page.getByRole('button', { name: '다음' }).click();
  await expect(page.getByText('화면이 다르게 보이나요?')).toBeVisible();
  await expect(page.locator('[data-support-details] + footer [data-next]')).toBeVisible();
  await expect(page.getByRole('button', { name: '복사하기' })).toBeEnabled();
  await expect(page.getByRole('button', { name: '다음' })).toBeEnabled();

  await page.goto('/tutorials/day-18/');
  await page.getByRole('button', { name: '다음' }).click();
  await page.getByRole('button', { name: '다음' }).click();
  const download = page.getByRole('link', { name: '카페 매출 CSV 다운로드' });
  await expect(download).toHaveAttribute('download', '');
  await expect(download.locator('xpath=ancestor::*[@data-coach]')).toHaveCount(1);
  await expect(page.locator('[data-coach] .guide-downloads a')).toHaveCount(4);

  await page.goto('/tutorials/day-19/');
  const day19Chooser = page.locator('[data-preflight]');
  if (await day19Chooser.isVisible()) {
    await page.getByRole('radio', { name: /Codex/ }).check();
    await page.getByRole('radio', { name: 'macOS' }).check();
    await page.getByRole('button', { name: '수업 시작' }).click();
  }
  await page.getByRole('button', { name: '다음' }).click();
  await expect(page.getByRole('button', { name: '다음' })).toBeEnabled();
  await expect(page.getByRole('link', { name: /GPTers/ })).toContainText('GPTers · 2026-07-16 확인');
  await expect(page.locator('[data-visual] a')).toHaveCount(0);
});

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`Day 17 optional blog grader works at ${viewport.width}px`, async ({ page, context }) => {
    await page.setViewportSize(viewport);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(() => {
      localStorage.setItem('ainight.version', '5');
      localStorage.setItem('ainight.position', JSON.stringify({ '17.common': 'd17-action-08' }));
    });
    await page.goto('/tutorials/day-17/');

    await expect(page.locator('[data-time]')).toHaveText('30분 + 선택 10분');
    await page.getByRole('button', { name: '다음' }).click();
    await expect(page.getByRole('heading', { name: '선택 실습. 블로그 글 채점하고 고치기' })).toBeVisible();
    await expect(page.getByText('비교할 만한 기존 글 세 개가 없으면 이 실습은 건너뛰고 회고로 넘어가도 돼요.', { exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: /참고 원문/ })).toContainText('100 School · 2026-07-27 확인');
    await expect(page.locator('[data-progress-label]')).toHaveText('10 / 11');

    await page.getByRole('button', { name: '복사하기' }).click();
    await expect(page.getByRole('button', { name: '복사했어요' })).toBeVisible();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('잘된 블로그 글 3개');

    await page.getByRole('button', { name: '다음' }).click();
    await expect(page.getByRole('heading', { name: '오늘의 회고' })).toBeVisible();
    await expect(page.locator('[data-progress-label]')).toHaveText('11 / 11');
  });
}

test('invalid saved positions recover and Day 20 completion remains deduplicated', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.setItem('ainight.position', JSON.stringify({ '7.common': 'missing-page', '20.common': 'd20-action-99' }));
    localStorage.setItem('ainight.done', JSON.stringify([20, '20', 19]));
  });
  await page.goto('/tutorials/day-07/');
  await expect(page.locator('[data-title]')).not.toBeEmpty();
  await expect(page.locator('[data-progress-label]')).toContainText('1 /');

  await page.goto('/tutorials/day-20/');
  await expect(page.getByRole('heading', { name: '오늘의 회고' })).toBeVisible();
  await page.getByRole('button', { name: '결과를 확인하고 수업 완료' }).click();
  await expect(page).toHaveURL(/\/tutorials\/$/);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('ainight.done'))).toBe('[19,20]');
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('ainight.completed'))).toBe('20');
  await page.goto('/tutorials/day-20/');
  await page.getByRole('button', { name: '결과를 확인하고 수업 완료' }).click();
  await expect(page).toHaveURL(/\/tutorials\/$/);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('ainight.done'))).toBe('[19,20]');
});

for (const app of ['codex', 'claude']) {
  for (const os of ['macos', 'windows']) {
    test(`Day 1 opens only the selected ${app}/${os} instructions`, async ({ page }) => {
      await page.goto('/tutorials/day-01/');
      await page.locator(`input[name="app"][value="${app}"]`).check();
      await page.locator(`input[name="os"][value="${os}"]`).check();
      await page.locator('[data-start]').click();
      const position = () => page.evaluate(key => JSON.parse(localStorage.getItem('ainight.position') ?? '{}')[key], `1.${app}`);
      const next = page.locator('[data-next]');
      await next.click();
      await next.click();
      await expect.poll(position).toBe(`d01-${app}-download`);
      const imageButton = page.locator('[data-image-open]');
      await expect(imageButton).toBeVisible();
      await imageButton.click();
      const dialog = page.getByRole('dialog', { name: '참고 화면 크게 보기' });
      await expect(dialog).toBeVisible();
      await dialog.getByRole('button', { name: '참고 화면 닫기' }).click();
      await expect(dialog).toBeHidden();
      await expect(imageButton).toBeFocused();
      for (let step = 0; step < 3; step += 1) await next.click();
      await expect.poll(position).toBe(`d01-folder-${os}`);
      await next.click();
      await next.click();
      await expect.poll(position).toBe(`d01-${app}-open-folder`);
      for (let step = 0; step < 3; step += 1) await next.click();
      await expect.poll(position).toBe('d01-finish');
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.done') ?? '[]'))).toEqual([]);
      await next.click();
      await expect(page).toHaveURL(/\/tutorials\/$/);
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ainight.done') ?? '[]'))).toEqual([1]);
    });
  }
}

for (const mode of ['scheduled', 'manual']) {
  test(`Day 5 keeps the ${mode} branch and its saved choice`, async ({ page }) => {
    await page.goto('/tutorials/day-05/');
    await page.locator('input[name="app"][value="claude"]').check();
    await page.locator('input[name="os"][value="windows"]').check();
    await page.locator('[data-start]').click();
    const next = page.locator('[data-next]');
    await next.click();
    await expect(next).toBeDisabled();
    await page.locator(`input[data-control="d05-run-mode"][value="${mode}"]`).check();
    await page.reload();
    await expect(page.locator(`input[data-control="d05-run-mode"][value="${mode}"]`)).toBeChecked();
    await expect(next).toBeEnabled();
    await next.click();
    const expected = mode === 'scheduled' ? 'd05-open-claude' : 'd05-capability';
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('ainight.position') ?? '{}')['5.claude'])).toBe(expected);
  });
}

test('changing the environment keeps a valid current step and recovers from an excluded step', async ({ page }) => {
  await page.goto('/tutorials/day-01/');
  await page.getByRole('radio', { name: /Codex/ }).check();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await page.locator('[data-start]').click();
  const next = page.locator('[data-next]');
  const position = () => page.evaluate(() => JSON.parse(localStorage.getItem('ainight.position') ?? '{}')['1.codex']);
  await next.click();
  await expect.poll(position).toBe('d01-prep');
  await page.getByRole('button', { name: '환경 변경' }).click();
  await page.getByRole('radio', { name: 'Windows' }).check();
  await page.getByRole('button', { name: '변경 저장' }).click();
  await expect.poll(position).toBe('d01-prep');
  await page.reload();
  await expect.poll(position).toBe('d01-prep');
  for (let step = 0; step < 4; step += 1) await next.click();
  await expect.poll(position).toBe('d01-folder-windows');
  await page.getByRole('button', { name: '환경 변경' }).click();
  await page.getByRole('radio', { name: 'macOS' }).check();
  await page.getByRole('button', { name: '변경 저장' }).click();
  await expect(page.locator('[data-lesson]')).toBeVisible();
  const recovered = await position();
  expect(recovered).toBeTruthy();
  expect(recovered).not.toBe('d01-folder-windows');
  await expect(next).toBeEnabled();
  await page.reload();
  await expect.poll(position).toBe(recovered);
});

test('a saved mid-lesson position reopens from home in the same browser only', async ({ context, browser, baseURL }) => {
  const first = await context.newPage();
  await first.goto(`${baseURL}/tutorials/day-01/`);
  await first.getByRole('radio', { name: /Codex/ }).check();
  await first.getByRole('radio', { name: 'macOS' }).check();
  await first.locator('[data-start]').click();
  for (let step = 0; step < 5; step += 1) await first.locator('[data-next]').click();
  await expect(first.locator('[data-visual]')).toHaveAttribute('data-view', 'WORKBENCH');
  const title = await first.locator('[data-title]').textContent();
  await first.close();

  const resumed = await context.newPage();
  await resumed.goto(`${baseURL}/`);
  await resumed.locator('[data-next-link]').click();
  await expect(resumed.locator('[data-next-link]')).toHaveText('이어서 공부하기');
  await resumed.locator('[data-next-link]').click();
  await expect(resumed.locator('[data-title]')).toHaveText(title!);
  expect(await resumed.evaluate(() => JSON.parse(localStorage.getItem('ainight.position')!)['1.codex'])).toBe('d01-folder-macos');
  await resumed.close();

  const fresh = await browser.newContext();
  const newPage = await fresh.newPage();
  await newPage.goto(`${baseURL}/tutorials/`);
  await expect(newPage.locator('[data-learning-start]')).toHaveAttribute('data-state', 'new');
  await expect(newPage.locator('[data-next-link]')).toHaveText('1일차 시작하기');
  await fresh.close();
});
