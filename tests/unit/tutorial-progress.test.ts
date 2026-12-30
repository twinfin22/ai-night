import { describe, expect, it } from 'vitest';
import { readLearningProgress, readTutorialPosition, runCourseMigrations, tutorialStorage } from '../../src/lib/tutorial-progress';

const storage = (initial: Record<string, string>): Storage => {
  const values = new Map(Object.entries(initial));
  return {
    get length() { return values.size; }, clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null, key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => { values.delete(key); }, setItem: (key, value) => { values.set(key, String(value)); },
  };
};

describe('Day 1 combined setup pages', () => {
  it.each(['codex', 'claude'] as const)('resumes old %s setup positions at their replacement steps', app => {
    const local = storage({
      [tutorialStorage.position]: JSON.stringify({ [`1.${app}`]: 'd01-prep', '2.common': 'd02-test' }),
      [tutorialStorage.done]: '[2]',
    });
    expect(readTutorialPosition(local, 1, app)).toBe(`d01-${app}-download`);
    expect(readTutorialPosition(local, 2, 'common')).toBe('d02-test');
    local.setItem(tutorialStorage.position, JSON.stringify({ [`1.${app}`]: 'd01-signin' }));
    expect(readTutorialPosition(local, 1, app)).toBe('d01-app-check');
    expect(local.getItem(tutorialStorage.done)).toBe('[2]');
  });
});

describe('Week 3 page migration', () => {
  it('only clears renamed Week 3 positions and is idempotent', () => {
    const local = storage({
      [tutorialStorage.version]: '5', [tutorialStorage.done]: '[11,15,19]', [tutorialStorage.last]: '19',
      [tutorialStorage.app]: 'codex', [tutorialStorage.position]: '{"11.common":"keep","12.common":"old","13.common":"old","14.common":"old","15.common":"old","15.codex":"old","15.claude":"old","19.common":"keep","11.codex":"keep","12.codex":"keep"}',
      [tutorialStorage.draft]: '{"d11-01":{"x":1}}', [tutorialStorage.migrations]: '{}',
    });
    expect(runCourseMigrations(local)).toBe(true);
    expect(local.getItem(tutorialStorage.position)).toBe('{"11.common":"keep","19.common":"keep","11.codex":"keep","12.codex":"keep"}');
    expect(local.getItem(tutorialStorage.done)).toBe('[11,15,19]');
    expect(local.getItem(tutorialStorage.app)).toBe('codex');
    expect(local.getItem(tutorialStorage.last)).toBe('19');
    expect(local.getItem(tutorialStorage.draft)).toBe('{"d11-01":{"x":1}}');
    const afterFirst = JSON.stringify([...Array(local.length)].map((_, index) => [local.key(index), local.getItem(local.key(index)!)]));
    expect(runCourseMigrations(local)).toBe(true);
    expect(JSON.stringify([...Array(local.length)].map((_, index) => [local.key(index), local.getItem(local.key(index)!)]))).toBe(afterFirst);
  });
});


describe('shared learning entry selection', () => {
  const ready = Array.from({ length: 20 }, (_, index) => index + 1);
  it('starts a new learner on day one and advances past completed days', () => {
    expect(readLearningProgress(() => storage({}), ready)).toMatchObject({ nextDay: 1, available: true, inProgress: false });
    expect(readLearningProgress(() => storage({ [tutorialStorage.done]: '[1,2]' }), ready)).toMatchObject({ nextDay: 3, done: [1,2] });
    expect(readLearningProgress(() => storage({ [tutorialStorage.done]: '["1","2"]' }), ready)).toMatchObject({ nextDay: 3, done: [1,2] });
  });
  it('resumes an unfinished saved lesson without changing its position or completions', () => {
    const local = storage({ [tutorialStorage.done]: '[1]', [tutorialStorage.last]: '8', [tutorialStorage.position]: '{"8.common":"d08-open"}' });
    expect(readLearningProgress(() => local, ready)).toMatchObject({ nextDay: 8, inProgress: true, done: [1] });
    expect(local.getItem(tutorialStorage.position)).toBe('{"8.common":"d08-open"}');
    expect(local.getItem(tutorialStorage.done)).toBe('[1]');
  });
  it('does not resume a completed lesson, an invalid day, or an empty position', () => {
    for (const last of ['1', '99', '2']) {
      expect(readLearningProgress(() => storage({ [tutorialStorage.done]: '[1]', [tutorialStorage.last]: last, [tutorialStorage.position]: '{"1.common":"saved","2.common":"","99.common":"saved"}' }), ready)).toMatchObject({ nextDay: 2, inProgress: false });
    }
  });
  it('recognizes a complete course and ignores duplicates and invalid completion values', () => {
    expect(readLearningProgress(() => storage({ [tutorialStorage.done]: JSON.stringify([...ready, 1, 99, '2', null]) }), ready)).toMatchObject({ allDone: true, done: ready });
  });
  it('tolerates malformed JSON and mismatched JSON shapes', () => {
    for (const value of ['broken', '{}', 'null', '"text"']) {
      expect(readLearningProgress(() => storage({ [tutorialStorage.done]: value, [tutorialStorage.position]: value }), ready)).toMatchObject({ nextDay: 1, done: [], available: true });
    }
  });
  it('falls back safely when storage access, reads, or writes are blocked', () => {
    const blocked = () => { throw new Error('blocked'); };
    for (const getStorage of [blocked, () => ({ ...storage({}), getItem: blocked }), () => ({ ...storage({}), setItem: blocked })]) {
      expect(readLearningProgress(getStorage, ready)).toEqual({ nextDay: 1, done: [], inProgress: false, allDone: false, available: false });
    }
  });
});
