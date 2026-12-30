import { describe, expect, it } from 'vitest';
import { statSync } from 'node:fs';
import { courseDays, courseVersion } from '../../src/data/course';
import manifest from '../../src/data/week1-screenshot-manifest.json';

type OfficialLink = {
  label: string;
  href: string;
  publisher: string;
  verifiedAt: string;
  accessNote: string;
};

const links = (page: unknown) => (page as { officialLinks?: OfficialLink[] }).officialLinks ?? [];

describe('Week 1 one-action course data', () => {
  it('keeps days 1 through 5 on the one-action renderer with unique page ids', () => {
    const week1 = courseDays.filter((day) => day.day >= 1 && day.day <= 5);

    expect(courseVersion).toBe('5');
    expect(week1).toHaveLength(5);

    for (const day of week1) {
      expect(day.experience).toBe('one-action');
      if (day.experience !== 'one-action') continue;

      const ids = day.pages.map((page) => page.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(ids[0]).toBe(`d${String(day.day).padStart(2, '0')}-start`);
      expect(day.pages.some((page) => page.kind === 'START')).toBe(true);
    }
  });

  it('takes both first-time and returning installers to the same login check', () => {
    const day = courseDays[0];
    if (day.experience !== 'one-action') throw new Error('Day 1 must use one-action pages.');
    expect(day.pages.some(page => page.id === 'd01-prep' || page.id === 'd01-signin')).toBe(false);
    for (const app of ['codex', 'claude']) {
      const pages = day.pages.filter(page => !page.track || page.track === app);
      const download = pages[1];
      expect(download.id).toBe(`d01-${app}-download`);
      expect(download.jump).toEqual({ label: '이미 설치했어요', targetId: 'd01-app-check' });
      expect(download.action).toContain('결제하지');
      expect(pages[2].id).toBe('d01-app-check');
      expect(pages[2].description).toContain('로그인');
      expect(pages[2].supporting).toContain('인증번호');
    }
  });

  it('shows the matching OS folder path, menu and completed name in the zoomable image', () => {
    const day = courseDays[0];
    if (day.experience !== 'one-action') throw new Error('Day 1 must use one-action pages.');
    const folders = day.pages.filter(page => page.id.startsWith('d01-folder-'));
    expect(folders).toHaveLength(2);
    for (const [platform, tool] of [['macos', 'Finder'], ['windows', '파일 탐색기']]) {
      const folder = folders.find(page => page.platform === platform)!;
      const image = folder.image!;
      expect(image.alt).toContain(tool);
      expect(image.alt).toMatch(/설명용 도해.*문서.*새 폴더.*ai-study/);
      expect(statSync(`public${image.src}`).size).toBeGreaterThan(0);
      expect(manifest.items.find(item => item.pageId === folder.id)).toMatchObject({
        deploy: image.src, alt: image.alt, platform,
      });
    }
  });

  it('keeps the read-only five-line request and prompts the learner to distinguish facts from guesses', () => {
    const day = courseDays[0];
    if (day.experience !== 'one-action') throw new Error('Day 1 must use one-action pages.');
    const first = day.pages.find(page => page.id === 'd01-first-prompt')!;
    expect(first.prompt).toContain('5줄');
    expect(first.prompt).toContain('수정하거나 삭제하지 마');
    expect(first.description).toMatch(/사실.*추측/);
  });

  it('adds the Day 1 safe-practice branch and keeps Day 2 instructions app-scoped', () => {
    const day1 = courseDays.find((day) => day.day === 1)!;
    const day2 = courseDays.find((day) => day.day === 2)!;
    if (day1.experience !== 'one-action' || day2.experience !== 'one-action') throw new Error('Week 1 must use one-action pages.');

    const prepIndex = day1.pages.findIndex((page) => page.id === 'd01-practice-material');
    const promptIndex = day1.pages.findIndex((page) => page.id === 'd01-first-prompt');
    expect(prepIndex).toBeGreaterThan(-1);
    expect(prepIndex).toBeLessThan(promptIndex);
    expect(day1.pages[prepIndex].description).toContain('개인정보가 없는 연습 파일');
    expect(day1.pages[promptIndex].prompt).toContain('[내가 하는 일]');

    const codexSave = day2.pages.find((page) => page.id === 'd02-save-codex')!;
    const claudeSave = day2.pages.find((page) => page.id === 'd02-save-claude')!;
    const reopen = day2.pages.find((page) => page.id === 'd02-test')!;
    expect(codexSave.track).toBe('codex');
    expect(codexSave.prompt).toContain('AGENTS.md');
    expect(claudeSave.track).toBe('claude');
    expect(claudeSave.prompt).toContain('Project instructions');
    expect(reopen.prompt).toContain('안전한 예시');
    expect(reopen.prompt).toContain('실제 파일 수정·삭제·발송은 하지 마');
  });

  it('keeps Day 4 and Day 5 official links inside the selected app track', () => {
    const day4 = courseDays.find((day) => day.day === 4)!;
    const day5 = courseDays.find((day) => day.day === 5)!;
    if (day4.experience !== 'one-action' || day5.experience !== 'one-action') throw new Error('Week 1 must use one-action pages.');

    const chatgpt = day4.pages.find((page) => page.id === 'd04-browser-codex')!;
    const claude = day4.pages.find((page) => page.id === 'd04-browser-claude')!;
    expect(chatgpt.track).toBe('codex');
    expect(chatgpt.image?.src).toBe('/assets/tutorials/week1/d04-chatgpt-chrome-official.png');
    expect(links(chatgpt)).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'ChatGPT 확장', publisher: 'OpenAI', verifiedAt: '2026-07-16' }),
    ]));
    expect(claude.track).toBe('claude');
    expect(links(claude)).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'Claude 확장', publisher: 'Anthropic', verifiedAt: '2026-07-16' }),
    ]));

    const codexSchedule = day5.pages.find((page) => page.id === 'd05-open-codex')!;
    const claudeSchedule = day5.pages.find((page) => page.id === 'd05-open-claude')!;
    expect(codexSchedule.description).toContain('Scheduled');
    expect(links(codexSchedule)[0]).toMatchObject({ href: 'https://developers.openai.com/codex/app/automations', publisher: 'OpenAI' });
    expect(claudeSchedule.action).toContain('Scheduled');
    expect(claudeSchedule.action).toContain('New task');
    expect(links(claudeSchedule)[0]).toMatchObject({ href: 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork', publisher: 'Anthropic' });
  });
});
