import { expect, it } from 'vitest';
import { weeks, courseDays } from '../../src/data/course';

it('주차와 수업 이름을 읽고 배울 내용을 알 수 있어요', () => {
  expect(weeks.map(w => w.theme)).toEqual([
    'AI 처음 시작하기', '문서와 홈페이지 만들기',
    '반복하는 업무 자동화하기', '내 사업에 맞게 AI 쓰기',
  ]);
  expect(courseDays.map(d => d.day)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  expect(courseDays[0].title).toBe('AI 앱 설치하고 작업 폴더 만들기');
  for (const day of courseDays) {
    expect(day.outcome).not.toMatch(/습니다[.!]?$/);
    if (day.experience !== 'one-action') continue;
    for (const p of day.pages) {
      for (const line of [p.description, p.action, p.supporting]) {
        expect(line ?? '', p.id).not.toMatch(/(?:[가-힣]니다|하십시오)[.!](?:\s|$)/);
      }
    }
  }
});
