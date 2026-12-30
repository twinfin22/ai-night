import { describe, expect, it } from 'vitest';
import { courseDays, type OneActionTutorialDay, type OneActionView } from '../../src/data/course';

const expectedViews: OneActionView[] = ['FOCUS', 'WORKBENCH', 'SPOTLIGHT', 'PROMPT', 'COMPARISON', 'WORKBOOK'];

describe('20-day practice outcomes', () => {
  const lessons = courseDays.filter((day): day is OneActionTutorialDay => day.experience === 'one-action');
  it('keeps the approved lesson order', () => {
    expect(lessons.map(day => day.day)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });

  for (const app of ['codex', 'claude'] as const) {
    // Only include fields the learner can read. Source records and author notes can describe different tasks.
    const pages = lessons.flatMap(day => day.pages.filter(page => !page.track || page.track === app));
    const byId = new Map(pages.map(page => [page.id, page]));
    const text = (id: string) => {
      const page = byId.get(id);
      if (!page) throw new Error(`Missing ${app} step: ${id}`);
      return [
        page.title, page.subtitle, page.description, page.action, page.prompt, page.supporting, page.outcome,
        ...(page.comparison ?? []).map(part => part.content),
      ].join(' ');
    };
    const prompt = (id: string) => byId.get(id)?.prompt;

    describe(app, () => {
      it('keeps practice open to the learner’s own business', () => {
        expect(pages.map(page => text(page.id)).join(' ')).not.toMatch(/꽃집|꽃다발/);
      });
      it('01 installs the app and distinguishes evidence from guesses', () => {
        expect(text(`d01-${app}-download`)).toContain('설치');
        for (const os of ['macos', 'windows']) expect(text(`d01-folder-${os}`)).toContain('ai-study');
        expect(prompt('d01-first-prompt')).toMatch(/내 일 3줄.*5줄.*사실.*추측/s);
      });
      it('02 applies and tests project instructions', () => {
        expect(text('d02-model')).toMatch(/모델.*승인/);
        expect(text(`d02-${app}-usage`)).toContain('사용량');
        expect(text(`d02-save-${app}`)).toContain(app === 'claude' ? 'Project instructions' : 'AGENTS.md');
        if (app === 'claude') expect(text('d02-save-claude')).toMatch(/직접.*저장/);
        expect(text('d02-test')).toMatch(/새 작업.*적용/);
      });
      it('03 requests a five-minute business consultation and revises a chosen action', () => {
        expect(text('d03-four-parts')).toMatch(/목적.*상황.*결과물.*조건/);
        expect(prompt('d03-consulting')).toMatch(/5분.*컨설팅.*실행안/s);
        expect(text('d03-choice')).toMatch(/실행안.*골라/);
        expect(prompt('d03-first-action')).toMatch(/15분.*고쳐/s);
      });
      it('04 verifies a Drive summary and browser extension permissions', () => {
        expect(prompt('d04-summary')).toMatch(/드라이브.*결정.*해야 할 일.*확인 필요/);
        expect(prompt('d04-verify')).toContain('원문 근거');
        expect(text(`d04-browser-${app}`)).toMatch(/권한.*연결/);
      });
      it('05 tests the weekly digest and edits only the draft before approval', () => {
        expect(prompt('d05-create')).toMatch(/매주 월요일.*관심 주제.*요약/);
        expect(text('d05-test')).toMatch(/한 번.*요약해줘.*출처/);
        expect(prompt('d05-change')).toMatch(/초안.*생성.*하지 마/);
        expect(text('d05-approve')).toContain('직접 승인');
        expect(text('d05-stop')).toContain('중지');
        expect(text('d05-manual-finish')).toContain('직접 실행');
      });
      it('06 defines success and repeats the check after fixes', () => {
        expect(prompt('d06-action-02')).toMatch(/목표.*맥락.*제약.*완료조건/s);
        expect(prompt('d06-action-05')).toMatch(/스스로 검사.*고치고.*같은 검사/);
      });
      it('07 converts a masked copy in either format and checks the original', () => {
        expect(text('d07-choice-output')).toMatch(/표.*문서.*문서.*슬라이드/);
        expect(prompt('d07-action-02')).toMatch(/개인정보.*사본/);
        expect(prompt('d07-action-docs')).toContain('Google Docs');
        expect(prompt('d07-action-slides')).toContain('5장 슬라이드');
        expect(prompt('d07-action-05')).toMatch(/원본.*대조/);
      });
      it('08 asks about the homepage before saving the approved plan', () => {
        expect(prompt('d08-action-01')).toMatch(/웹사이트.*질문/);
        expect(prompt('d08-action-04')).toMatch(/승인.*PLAN\.md.*저장/);
      });
      it('09 builds the chosen design and checks it at both screen sizes', () => {
        expect(prompt('d09-action-02')).toMatch(/PLAN\.md.*디자인.*웹사이트/);
        expect(prompt('d09-action-03')).toMatch(/휴대폰.*컴퓨터.*검사/);
      });
      it('10 checks the live address and prepares sharing without sending', () => {
        expect(prompt('d10-action-03')).toMatch(/GitHub.*승인.*푸시/);
        expect(text('d10-action-04')).toContain('Vercel');
        expect(text('d10-action-06')).toContain('공개 주소');
        expect(text('d10-action-07')).toMatch(/공개.*주소.*공유.*전송은 하지 마/);
      });
      it('11 applies only recurring preferences and checks a new conversation', () => {
        expect(prompt('d11-02')).toMatch(/회고.*반복/);
        expect(text(`d11-01-${app}`)).toContain(app === 'claude' ? 'Project instructions' : 'AGENTS.md');
        expect(text('d11-06')).toMatch(/새 대화.*규칙/);
      });
      it('12 compares the Clova Note transcript with the original and saves it', () => {
        expect(text('d12-prep-audio')).toMatch(/클로바노트.*내 회의 녹음/);
        expect(text('d12-03')).toContain('원래 음성');
        expect(text('d12-06')).toContain('.txt');
      });
      it('13 tests the minutes skill against the same transcript after revision', () => {
        expect(prompt('d13-01')).toMatch(/회의록.*양식.*SKILL.md/);
        expect(prompt('d13-04')).toContain('원본 근거');
        expect(prompt('d13-06')).toMatch(/승인.*같은 음성 기록 파일/);
      });
      it('14 tests the approved five-step skill', () => {
        for (const [index, letter] of [...'BUILD'].entries()) expect(prompt(`d14-0${index + 2}`)).toContain(`BUILD의 ${letter}`);
        expect(prompt('d14-07')).toMatch(/승인.*스킬.*시험.*통과/);
      });
      it('15 tests the start condition and human checks before scheduling', () => {
        expect(prompt('d15-02')).toMatch(/정해진 시간.*새 자료/);
        expect(prompt('d15-03')).toContain('중단');
        expect(prompt('d15-07')).toMatch(/예약하기 전.*시험 실행.*내가 확인/);
      });
      it('16 saves the blog workflow with its review rules', () => {
        expect(text('d16-action-01')).toContain('블로그');
        expect(prompt('d16-action-08')).toMatch(/검수 규칙.*스킬.*저장/);
      });
      it('17 uses the learner’s materials to test and repair the skill', () => {
        expect(prompt('d17-action-02')).toMatch(/스킬.*가게 소개.*상품 정보.*기존 글/);
        expect(prompt('d17-action-08')).toMatch(/가드레일.*기존 파일/);
      });
      it('18 checks masked business data before selecting a weekly action', () => {
        expect(text('d18-action-01')).toMatch(/개인정보.*사본/);
        expect(prompt('d18-action-02')).toMatch(/업종.*기간.*자료 종류.*질문/);
        expect(prompt('d18-action-02')?.match(/\[[^\]]+\]/g)).toHaveLength(2);
        expect(text('d18-action-04')).toContain('장부');
        expect(prompt('d18-action-05')).toContain('이번 주');
        expect(prompt('d18-action-06')).toMatch(/D→I→G.*dashboard/);
      });
      it('19 uses the chosen community or newsletter for a weekly digest', () => {
        expect(text('d19-action-01')).toContain('커뮤니티');
        expect(text('d19-action-02')).toContain('뉴스레터');
        expect(text('d19-action-04')).toMatch(/가입.*구독/);
        expect(prompt(`d19-action-08-${app}`)).toMatch(/채널.*주제.*요약.*승인.*매주/);
      });
      it('20 derives strengths, obstacles and approved rules from actual records', () => {
        expect(prompt('d20-action-01')).toContain('daily_retro.md');
        expect(prompt('d20-action-03')).toMatch(/강점.*막힌.*근거/);
        expect(prompt('d20-action-06')).toMatch(/반복.*활용법.*지침/);
        expect(prompt('d20-action-07')).toMatch(/승인.*새 작업/);
      });
    });
  }
});

describe('one-action view contract', () => {
  it('keeps all six view types in the shared one-action course', () => {
    const views = new Set(
      courseDays
        .filter((day): day is OneActionTutorialDay => day.experience === 'one-action')
        .flatMap((day) => day.pages.map((page) => page.view)),
    );

    expect([...views].sort()).toEqual([...expectedViews].sort());
  });

  it('keeps each page on exactly one supported renderer view', () => {
    const oneActionDays = courseDays.filter((day): day is OneActionTutorialDay => day.experience === 'one-action');
    expect(oneActionDays.flatMap((day) => day.pages).every((page) => expectedViews.includes(page.view))).toBe(true);
  });

  it('uses no advanceWhen flags and gives every choice control a unique ID within its lesson', () => {
    const pages = courseDays.filter((day): day is OneActionTutorialDay => day.experience === 'one-action').flatMap((day) => day.pages);
    const lessons = courseDays.filter((day): day is OneActionTutorialDay => day.experience === 'one-action');
    expect(pages.every((page) => !('advanceWhen' in page))).toBe(true);
    for (const lesson of lessons) {
      const controlIds = lesson.pages.flatMap((page) => (page.controls || []).map((control) => control.id));
      expect(new Set(controlIds).size).toBe(controlIds.length);
    }
  });
});
