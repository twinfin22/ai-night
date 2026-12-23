import { expect, test } from '@playwright/test';

const email = 'mailto:hey@ai-night.study';
const instagram = 'https://ig.me/m/ai.yahak';

test('home contact section offers exactly email and Instagram DM', async ({ page }) => {
  await page.goto('/#form');
  await expect(page).toHaveURL(/\/#form$/);
  const main = page.locator('#form');
  await expect(main.getByRole('link')).toHaveCount(2);
  await expect(main.getByRole('link', { name: '이메일', exact: true })).toHaveAttribute('href', email);
  await expect(main.getByRole('link', { name: '인스타그램', exact: true })).toHaveAttribute('href', instagram);
  await expect(page.locator('form, a[href*="calendly.com"], a[href="mailto:hello@ai-night.study"]')).toHaveCount(0);
});

test('tutorial keeps accessible help with the same two channels', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('ainight.version', '5');
    localStorage.setItem('ainight.app', 'codex');
    localStorage.setItem('ainight.os', 'macos');
  });
  await page.goto('/tutorials/day-01/');
  const trigger = page.getByRole('button', { name: '도움이 필요해요' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '어디서 막혔나요?' });
  await expect(dialog.getByRole('link')).toHaveCount(2);
  await expect(dialog.getByRole('link', { name: '이메일', exact: true })).toHaveAttribute('href', email);
  await expect(dialog.getByRole('link', { name: '인스타그램', exact: true })).toHaveAttribute('href', instagram);
  await expect(dialog.locator('form')).toHaveCount(0);
  await dialog.getByRole('button', { name: '문의 창 닫기' }).click();
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('on mobile keyboard opens and dismisses the help dialog with focus restored', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('ainight.version', '5');
    localStorage.setItem('ainight.app', 'codex');
    localStorage.setItem('ainight.os', 'macos');
  });
  await page.goto('/tutorials/day-01/');
  const trigger = page.getByRole('button', { name: '도움이 필요해요' });
  for (let tab = 0; tab < 15 && !(await trigger.evaluate(el => el === document.activeElement)); tab += 1) {
    await page.keyboard.press('Tab');
  }
  await expect(trigger).toBeFocused();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: '어디서 막혔나요?' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
