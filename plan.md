# AI 야학 홈 통합과 튜토리얼 개편 구현 계획

> 2026-12-23 · 로컬 검토용 · 사용자 피드백 반영
> 실행 담당자는 아래 체크박스로 진행 상황을 기록한다. Superpowers 실행 방식은 사용자 선택 후 적용한다. 직접 진행할 때는 `executing-plans`, 작업별로 위임할 때는 `subagent-driven-development`를 사용한다.

**목표**  홈 한 페이지에서 교육을 살펴보고 문의할 수 있게 한다. 튜토리얼을 열면 처음 배우는 사람은 첫 수업을 시작하고, 돌아온 수강생은 하던 단계로 돌아간다.

**구조**  Astro가 홈과 수업 목록을 정적으로 렌더링한다. 브라우저에서 기존 학습 기록을 읽어 홈의 튜토리얼 영역과 수업 목록 상단만 바꾼다. 수업 선택과 복원에는 기존 진도 코드를 쓴다.

**기술**  Astro 7, TypeScript, CSS, Web Storage, Vitest, Playwright

**기준 자료**  2026-12-23 대화의 확정 사항과 첨부 이미지 1~3을 아래에 기록했다. 이전 계획과 11월 검증 이력은 `git show ab72b34:plan.md`로 확인할 수 있다. 현재 공개 홈과 로컬 홈이 다르므로 구현 직전 GitHub의 배포 기준 커밋과 작업 브랜치를 대조한다.

## 공통 기준

- 공통 헤더는 **[흑백 로고]　튜토리얼　현장 사례　[문의하기]** 순서다. 문의하기만 주황색 버튼으로 표시한다. 교육 주제와 후기는 본문에서 읽는다.
- 사이트 로고는 첨부 1의 왼쪽 정사각형 `/favicon.svg`만 쓴다. 바로 옆 브랜드 글자를 없앤다. 히어로의 제목과 본문 속 이름, 실습 도구의 상표는 유지한다.
- 첨부 2의 검은 배경, 크림색 글자, 주황색 강조와 둥근 버튼을 홈, 수업 목록, 개별 수업에 일관되게 쓴다. 홈 히어로는 학습 기록과 관계없이 같다.
- 홈 아래에 수업 20개를 전부 나열하지 않는다. 수업 목록과 개별 실습은 각각 기존 주소를 유지한다. 공개 문의는 이메일과 인스타그램 DM 두 가지다.
- 튜토리얼의 모든 학습자 안내는 `humanizer-ko`로 다듬고 해요체로 통일한다. 원문 후기와 예전 홈 히어로 문구는 보존한다. 이번 개편에서는 교육 과정, 수업 번호, 진도 형식, 분석 도구 설정을 변경하지 않는다.

## 홈에서 보이는 순서

| 순서 | 영역과 기존 링크 | 구성 |
|---|---|---|
| 1 | 히어로 | 첨부 2와 같은 전폭 사진, 어두운 오버레이, 두 줄 제목, 소개 문구, ‘강의 문의하기’ 버튼. 버튼은 `/#form`으로 이동 |
| 2 | 튜토리얼 `#modules` | 기록이 없으면 4주 커리큘럼의 주차별 제목과 요약을 보여주고 수업 목록으로 안내한다. 기록이 있으면 ‘튜토리얼 바로가기’를 앞에 둔다. |
| 3 | 교육 주제 `#outputs` | 기존 주제와 결과물을 살린다. 내 자료를 가져와 수업에서 만들고 업무에 쓰는 방식을 주제 설명에 녹인다. 기존 `#difference`도 여기서 받는다. |
| 4 | 현장 사례 `#studio` | 기존 현장 사진, 사례, 관련 링크를 살린다. 하단 `#expertise`에 기존 프로필과 실제 교육 경험을 두세 문장으로 소개한다. |
| 5 | 참여자 후기 `#voices` | 기존 후기 4건의 본문과 작성자 표기를 그대로 옮긴다. 홈의 중복 발췌는 없앤다. |
| 6 | 문의하기 `#form` | ‘이메일’, ‘인스타그램’ 버튼과 `hey@ai-night.study`, `@ai.yahak`을 표시한다. 강의 문의는 대상과 희망 일정, 수업 질문은 막힌 단계를 알려 달라고 안내한다. |

## 수업을 처음 열 때와 다시 열 때

방문 횟수를 세지 않는다. 같은 브라우저에서 수업을 시작하거나 완료한 기록이 있을 때만 이어보기 화면을 쓴다. 단순 방문, 앱 선택, 저장소 버전 기록만으로는 화면을 바꾸지 않는다.

| 기존 기록 | 홈의 튜토리얼 영역 | `/tutorials/` 상단과 버튼 |
|---|---|---|
| 없음 | 4주 커리큘럼 요약과 ‘튜토리얼 보기’ | 소개와 첫 수업 카드. ‘1일차 시작하기’ |
| 진행 중 | ‘튜토리얼 바로가기’ | 마지막 미완료 수업과 ‘이어서 공부하기’. 저장된 단계 복원 |
| 일부 완료, 진행 중인 수업 없음 | 같은 바로가기 | 첫 미완료 수업과 ‘다음 수업 시작하기’ |
| 전부 완료 | 같은 바로가기 | ‘수업을 모두 마쳤어요’와 ‘전체 수업 다시 보기’ |
| 저장소 차단 또는 읽기 실패 | 기록이 없을 때와 동일 | 첫 수업과 목록을 열 수 있다. 저장할 수 없다는 안내만 짧게 표시 |

### 화면과 문구 시안

- 홈의 튜토리얼은 사용자 피드백에 따라 A안으로 변경한다. 실제 1~4주차 수업명과 학습 내용 요약을 쓰고 ‘튜토리얼 보기’ 버튼으로 연결한다. 기존 B안의 가상 실습 예시 카드는 제거한다.
- 첫 수업 전에는 첨부 3의 두 칸을 위에서 맞추고 너비를 약 55 대 45로 조정한다. 왼쪽에는 제목과 짧은 소개, 오른쪽에는 첫 수업에서 할 일과 시작 버튼을 둔다. 헤더 아래와 제목 위의 과도한 여백을 줄인다.
- 왼쪽 문구 예시로 제목은 ‘내 일에 AI 써보기’, 본문은 ‘가게 소개를 홈페이지로 만들고, 회의 녹음을 회의록으로 정리해 봐요.’를 쓴다. 오른쪽 제목은 ‘1일차. AI 앱 설치하고 작업 폴더 만들기’로 시작한다.
- 과정 기간, 전체 수업 수, 준비물, 운영체제, 도구 목록을 히어로에 나열하지 않는다. 빈 진도 막대와 0일 완료 표시도 숨긴다. 앱과 컴퓨터 종류는 실제로 선택하는 단계에서만 안내한다.
- 학습 기록이 있으면 소개를 접고 가로 한 줄에 수업명, 진도, 버튼을 배치한다. 바로 아래에 주차별 목록이 보인다. 모바일에서는 수업명과 버튼을 위아래로 배치한다. ‘전체 수업 보기’는 현재 페이지의 `#lessons`로 이동한다.

## 구현 전 점검할 다섯 가지

1. 구주소에 붙은 `#voices` 등이 홈 이동 중 사라지거나 고정 헤더가 제목을 가리지 않는지 확인한다. 작업 1
2. 수업 목록만 보고 돌아왔을 때 빈 저장 키 때문에 이어보기 화면이 나오지 않아야 한다. 작업 2
3. 1일차를 마치고 3일차를 열었다면 아직 시작하지 않은 2일차보다 하던 3일차가 우선이다. 작업 2
4. 브라우저 저장이 차단돼도 첫 수업과 도움말을 열 수 있어야 한다. 작업 2
5. 문구를 바꾼 뒤에도 앱과 운영체제별 안내, 7일차 문서·슬라이드 분기, 복사용 요청문이 서로 섞이지 않아야 한다. 작업 3

## 작업 1. 홈과 공통 메뉴 통합

**파일**  `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/contact.astro`, `src/components/SiteHeader.astro`, `src/components/SiteFooter.astro`, `src/styles/global.css`, `vercel.json`. 홈의 수업 영역은 작업 2에서 교체한다.

**연결 규칙**  로고는 `/`, 튜토리얼은 `/tutorials/`, 현장 사례는 `/#studio`, 문의하기는 `/#form`이다. `SiteHeader`의 `current`는 수업 목록에서만 `'tutorials'`를 받는다. 문의 링크는 `src/lib/contact-channels.ts`의 `CONTACT_MAILTO`, `INSTAGRAM_DM`을 재사용한다.

- [x] `tests/e2e/learning-home.spec.ts`의 옛 메뉴·페이지·앵커 기대값을 아래 기준으로 바꾼다. `tests/e2e/contact-limits.spec.ts`는 `/#form` 안의 링크 2개만 검사한다. 개별 수업 도움말 검사는 유지한다.

```ts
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
```

- [x] `npx playwright test learning-home.spec.ts contact-limits.spec.ts`로 새 메뉴·섹션 검사가 기존 화면에서 실패하는지 확인한다.
- [x] `about.astro`의 사진 `/assets/photo_2026-05-29_18-47-27.jpg`, ‘로컬 비즈니스를 위한 AI 야학’ 제목, 소개 원문과 버튼 스타일을 홈에 옮긴다. 첨부 2와 사진 위치, 줄바꿈, 강조색을 대조한다.
- [x] 위 순서대로 홈의 직계 섹션 6개를 구성한다. 상단부터 `hero`, `modules`, `outputs`, `studio`, `voices`, `form`을 ID로 쓴다. `programTracks`, `gallery`, 사진 이동 스크립트와 모션 줄이기 설정, `quotes`를 살린다. `expertiseGroups`에서 확인한 이력만 요약한다.
- [x] 헤더·푸터를 교체하고 모바일에서도 메뉴 세 개를 바로 누를 수 있게 한다. 앵커에는 고정 헤더 높이에 맞춰 `scroll-margin-top`을 적용한다. 홈 제목, 설명, canonical을 갱신한다.
- [x] 기존 홈의 외부 페이지 이동 스크립트를 없앤다. 내용을 옮긴 뒤 소개·문의 페이지 파일을 제거하고 `vercel.json`에 `/about`과 `/about/`은 `/`, `/contact`와 `/contact/`는 `/#form`으로 가는 영구 리디렉션을 구성한다. 소개 링크의 기존 해시는 브라우저가 홈에서 이어받도록 둔다.
- [x] 같은 테스트를 다시 실행한다. `/#voices`, `/#form`, `/#expertise`는 홈에 남고, 문의 링크는 `mailto:hey@ai-night.study`와 `https://ig.me/m/ai.yahak`이어야 한다. 실제 발송은 하지 않는다. 호스팅 리디렉션은 작업 4에서 따로 확인한다.
- [x] 변경분 검토 단위는 `feat(home): reunite training information and contact on the landing page`로 묶는다.

## 작업 2. 수업 기록에 따른 홈과 튜토리얼 상단

**파일**  `src/pages/index.astro`, `src/pages/tutorials/index.astro`, `src/components/LearningStart.astro`, `src/styles/global.css`. `src/lib/tutorial-progress.ts`의 기존 선택 규칙과 키를 유지한다.

**입출력**  `LearningStart`의 속성을 `presentation: 'home' | 'tutorials'`로 정한다. `readLearningProgress(() => window.localStorage, readyDays)`의 반환값을 사용한다. `data-learning-start`에 `data-state="new|active|partial|complete|unavailable"` 중 하나를 표시한다. 수업 주소는 `dayPath(day)`로 만든다.

- [x] `tests/e2e/learning-home.spec.ts`의 상태별 검사를 위 표로 바꾼다. 홈과 목록이 같은 주소를 요구하던 검사를 분리한다. 홈의 바로가기는 항상 목록을 열고, 목록의 버튼이 실제 수업을 연다.

```ts
test('수업을 열기 전에는 계속 첫 화면을 보여요', async ({ page, context }) => {
  await page.goto('/');
  await expect(page.getByRole('list', { name: '4주 커리큘럼' }).getByRole('listitem')).toHaveCount(4);
  await page.goto('/tutorials/');
  await page.reload();
  await expect(page.locator('[data-learning-start]')).toHaveAttribute('data-state', 'new');
  await expect(page.locator('[data-progress-bar]')).toBeHidden();
  await expect(page.locator('[data-next-link]')).toHaveAttribute('href', '/tutorials/day-01/');
  await expect(page.locator('.tutorials-hero')).not.toContainText(/4주 과정|준비물|사용 도구|0일 완료/);
  expect(await context.cookies()).toEqual([]);
});
```

- [x] 기존 테스트의 저장값을 사용해 `done=[1]`, `last=3`, `position={'3.common':'d03-start'}`이면 3일차, `done=[1,2]`만 있으면 3일차, 전부 완료하면 `#lessons`인지 검증한다. `d01-folder-macos` 복원 검사는 홈에서 목록을 거쳐 이어서 열도록 바꾼다. 저장 차단 시에는 1일차와 도움말까지 열고 페이지 오류가 없는지 확인한다.
- [x] `npx playwright test learning-home.spec.ts analytics.spec.ts`를 실행해 새 상태와 미리보기 검사가 실패하는지 확인한다.
- [x] 학습 상태는 아래 순서로 계산한다. `ainight.migrations`, `ainight.version`, 빈 `ainight.position`은 학습 근거로 쓰지 않는다.

```ts
const state = !progress.available ? 'unavailable'
  : progress.allDone ? 'complete'
  : progress.inProgress ? 'active'
  : progress.done.length ? 'partial' : 'new';
```

- [x] 홈에서 4주차 과정 요약을 렌더링하고 목록 링크로 연결한다. 기록이 있으면 과정 요약을 접고 짧은 바로가기를 보여준다.
- [x] 목록에서 `.tutorials-hero`의 하단 정렬과 고정 최소 높이를 없앤다. 첫 화면은 상단 정렬 두 칸, 학습 중에는 짧은 진도 영역을 쓴다. `.course-weeks`에 `id="lessons"`를 주고 `#week-1`부터 `#week-4`까지 유지한다. ‘처음부터 보기’는 기록 삭제 없이 1일차로 연결한다.
- [x] 저장 안내는 버튼 근처에 ‘진도는 지금 쓰는 브라우저에만 저장돼요.’ 한 줄로 둔다. 저장 실패 때는 ‘진도를 저장할 수 없어요. 수업은 계속 들을 수 있어요.’로 바꾼다. 새 방문 쿠키나 분석 이벤트를 추가하지 않는다.
- [x] 위 Playwright 검사와 `npx vitest run tests/unit/tutorial-progress.test.ts`를 다시 실행한다. 자바스크립트가 꺼져 있어도 홈에서 목록으로, 목록에서 1일차로 이동해야 한다.
- [x] 변경분 검토 단위는 `feat(tutorials): adapt the introduction to saved lesson progress`로 묶는다.

## 작업 3. 수업 전체의 해요체 편집과 로고 통일

**수정 위치**

| 파일 | 담당 범위 |
|---|---|
| `src/data/course.ts`, `src/data/course-week1.ts`, `src/data/course-week2.ts`, `src/data/course-week3.ts`, `src/data/course-week4.ts` | 주차 이름, 수업 제목, 결과물, 각 단계의 안내·도움말·선택지·회고 |
| `src/pages/tutorials/index.astro`, `src/pages/tutorials/[day].astro`, `src/components/OneActionTutorial.astro`, `src/components/LearningStart.astro` | 목록, 준비 화면, 수업 내부, 버튼, 저장 실패 안내, 완료 화면 |
| `src/lib/tutorial-progress.ts`, `src/styles/global.css` | 학습자에게 보이는 오류 문구와 줄바꿈. 기존 저장 형식과 완료 처리 유지 |
| `src/components/ModuleTemplate.astro`, `src/data/tutorial-meta.ts`, `src/data/feedback-tutorial.ts`, `src/data/skill-tutorial.ts` | 아직 별도로 열리는 피드백·스킬 튜토리얼과 공통 로고. 기존 리디렉션은 유지 |

**데이터 규칙**  공개 목록은 `weeks[].theme`과 `courseDays`를 사용한다. 20일치 실제 데이터는 각 주차 파일에서 온다. `course.ts`의 비활성 `legacyCourseDays`를 일괄 치환하지 않는다. 2주차의 원본 39행과 출처 정보는 보존하고 `week2DayMetadata`, `toPage`, `pageOverrides`에서 표시 문구를 바꾼다. 3주차는 `week3CourseDays`를 생성하는 원고와 변환 후 덧붙이는 문구를 함께 검수한다.

- [x] `tests/unit/tutorial-copy.test.ts`를 만들고 아래 검사를 넣는다. `tests/e2e/week1.spec.ts`의 첫 제목은 ‘어떤 AI로 실습할까요?’로 바꾼다.

```ts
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
```

- [x] `npx vitest run tests/unit/tutorial-copy.test.ts`로 현재 주차명에서 실패하는지 확인한다. 이 검사는 반복되는 어미를 찾는 보조 수단이다. 직접 인용과 실제 버튼 이름은 편집 검수에서 구분한다.
- [x] 1~5일차는 설치와 첫 대화를 다듬는다. 예를 들어 ‘이미 있는 계정이면 새로 만들지 않습니다’를 ‘계정이 있으면 그대로 로그인하세요’로 쓴다. 비밀번호·인증번호를 AI에 보내지 말라는 주의도 남긴다.
- [x] 6~10일차는 만들 문서와 홈페이지 중심으로 설명한다. 7일차 슬라이드와 문서 선택, 8일차 계획, 9일차 제작, 10일차 공개의 관계를 유지한다.
- [x] 11~15일차는 녹음, 회의록과 자동화 실습에서 직접 확인할 내용을 먼저 쓴다. 사람의 검토나 실행 승인이 필요한 조건을 빼지 않는다.
- [x] 16~20일차는 ‘시운전 해보고 수선하기’ 같은 표현을 ‘블로그 글을 써 보고 어색한 부분 고치기’처럼 바꾼다. 학습자가 직접 쓰는 회고는 그대로 둔다.
- [x] 공통 화면과 별도 튜토리얼의 안내도 같은 기준으로 편집한다. 한 화면에 한 가지 행동을 안내하고, 클릭할 메뉴의 실제 이름은 유지한다. 버튼은 ‘복사하기’, ‘다음’처럼 짧게 쓴다. 로고 옆 중복 문구를 없애고 개별 수업 로고의 목록 복귀 기능과 접근성 이름을 유지한다.
- [x] 각 주차를 마칠 때 기존 단계 ID, 분기 조건, 링크, 숫자와 단위, 프롬프트의 교체 항목, 파일 경로를 수정 전과 대조한다. 복사용 요청문은 안내문과 따로 읽고, 명령·제약·출력 형식을 보존한다. 예시 입력이나 학습자 답변은 말투 치환 대상에서 뺀다.
- [x] `npm run test:unit`과 `npx playwright test week1.spec.ts week2.spec.ts week3.spec.ts one-action-regression.spec.ts`를 실행한다. 기존 문구를 직접 참조하는 검사는 새 문구에 맞추되, 수업 분기와 화면 수, 마지막 확인 버튼을 눌러야 완료되는 조건은 유지한다.
- [x] 변경분 검토 단위는 `refactor(tutorials): use plain Korean throughout the lessons`로 묶는다.

## 작업 4. 검증 스크립트와 실제 화면 대조

**파일**  `scripts/verify-tutorial-contracts.mjs`, `tests/e2e/contact-limits.spec.ts`, `tests/e2e/analytics.spec.ts`, `tests/e2e/learning-home.spec.ts` 및 위 작업에서 바꾼 테스트.

**기존 불일치**  2026-12-23 기존 `dist`에서 `node scripts/verify-tutorial-contracts.mjs`를 실행했을 때 없어진 도움말 폼의 글자 수 제한과 요청 유형 검사 두 건이 실패했다. 공개 도움말은 이메일과 인스타그램 DM을 사용한다. 폼을 다시 만들 필요는 없다.

- [x] 변경 전후에 `npm run verify:tutorials`를 실행해 새 빌드 기준 실패 항목을 구분한다. 정적 검사에서 옛 폼에만 해당하는 두 조건을 아래 조건으로 교체한다. 서버 API 검증, 대화상자 포커스 복귀, 진도와 공개 자산 검사는 유지한다.

```js
has(component, 'href={CONTACT_MAILTO}', 'Tutorial email link is missing');
has(component, 'href={INSTAGRAM_DM}', 'Tutorial Instagram link is missing');
assert(!component.includes('<form'), 'Tutorial help must not submit a contact form');
```

- [x] `npm run build`, `npm run verify:tutorials`, `npm run test:unit`, `npm run test:e2e`를 실행한다. 각 명령의 종료 코드와 실패·건너뜀을 기록한다. 20개 수업 경로와 앱·운영체제·선택지 분기, 이미지, 대화상자, 복사와 진도 복원을 확인한다.
- [x] 360px, 390px, 768px, 1280px, 1440px에서 홈과 목록을 연다. 헤더 메뉴가 잘리지 않고, 제목과 버튼이 겹치지 않으며, 수업 카드의 한글 단어가 부자연스럽게 끊기지 않아야 한다. 탭 키로 메뉴와 문의 버튼까지 이동하고 사진 넘기기와 모션 줄이기를 확인한다.
- [x] 새 브라우저에서 홈과 목록을 반복 방문한다. 첫 수업을 시작하고 브라우저를 다시 연 뒤 저장한 단계로 이동한다. 다른 브라우저에서는 첫 화면을 기대한다. 기본 빌드에서 새 쿠키와 GA4 요청이 생기지 않는지 확인한다.
- [ ] 추후 배포를 별도로 승인하면 `/about`, `/about/#voices`, `/about/#expertise`, `/contact`, `/contact/`를 직접 연다. 소개 주소 세 개는 각각 홈 상단, 후기, 강사 소개로 이동하고 문의 주소 두 개는 모두 같은 문의 영역으로 이동해야 한다. Git 연동 미리보기는 사용자가 취소했으므로 현재는 `bun run dev`에서 화면을 검토한다.
- [x] 변경분 검토 단위는 `test(site): verify contact links and lesson navigation`으로 묶는다. 사용자 승인 전에는 외부 쓰기나 배포를 진행하지 않는다. 배포 시 GitHub MCP로 검토한 커밋을 호스팅의 Git 연동으로 배포한다.

### 구현 및 검증 기록 (2026-12-23)

- 기준 커밋: 공개 Vercel 배포와 GitHub main 모두 `e639fb0`. 작업 브랜치는 `codex/ai-yahak-workspace-20261222` (`e34bc11` 기반).
- `npm run build` 종료 0 (29개 정적 페이지, 오류·경고 0).
- `npm run verify:tutorials` 종료 0 (20개 수업 경로, 198개 화면, 앱·OS·선택지 분기 88개, 로컬 자산 36개).
- 초기 구현의 `npm run test:unit` 종료 0 (Vitest 통과 51개, Redis 실행 파일 부재로 5개 건너뜀, 공개 자산 보안 테스트 통과 6개). 문의 화면에서 쓰지 않던 `/api/contact`와 Redis 코드 및 관련 테스트는 이후 사용자 승인으로 제거했다. 현재 문의 채널은 이메일과 인스타그램이며, 학습 진도는 브라우저에 저장된다.
- `npm run test:e2e` 종료 0 (Chromium 46개 통과, 실패·건너뜀 0). 5개 화면 폭, 키보드 이동, 사진 로딩·이동·모션 줄이기, 브라우저 재실행 후 수업 단계 복원 및 별도 피드백·스킬 튜토리얼의 390/1440px 화면과 요청문 복사도 검증.
- 초기 구현 당시 첨부 이미지 원본 파일은 확인할 수 없어 기존 소개 페이지와 계획에 기록된 화면 기준을 사용했다. 당시 사용했던 가상 실습 예시는 후속 디자인 수정으로 4주 커리큘럼 요약으로 교체했다.
- 이후 사용자 피드백에 따라 Git 연동 미리보기를 취소했다. 호스팅 리디렉션 확인은 향후 배포 시 진행한다.
- 후속 디자인 변경 및 문의 API 제거 후 `bun run test:unit`은 Vitest 36개와 보안 테스트 6개, `bun run test:e2e`는 Chromium 46개가 모두 통과했다. 건너뛴 테스트는 없다. 375/768/1024/1440px 화면과 기존 학습 단계 복원, 문의 링크, 사진 이동, 구주소 해시 이동을 확인했다.

## 진도 저장과 개인정보 검토 범위

2026-12-23 새 Chrome 프로필에서 공개 홈, 수업 목록, 1일차 진입 화면, 소개, 문의를 확인했다. 다섯 페이지에서 확인한 쿠키는 0개였고 `gtag`는 초기화되지 않았다. 첫 방문에도 브라우저에 저장 형식 버전, 이전 기록 변환 표시, 빈 수업 위치가 생겼다. 이 세 항목의 존재만으로 재방문 화면을 띄우지 않는다.

진도 판정에는 이 브라우저의 수업 위치와 완료 기록만 사용한다. 사이트 데이터를 지우거나 다른 기기에서 열면 진도가 보이지 않을 수 있다. 수업에서 쓰는 기존 선택값과 임시 답안은 방문 판정에 사용하지 않는다. 진도 저장만을 위한 별도 쿠키 배너는 이번 계획에 넣지 않는다.

`src/layouts/Base.astro`는 `PUBLIC_GA4_ID`가 설정되면 분석 태그와 유입 주소 전송을 활성화할 수 있다. 향후 통계를 켜거나 저장 항목을 외부로 보낼 때는 수집 항목, 개인 식별 가능성, 처리 근거와 고지·거부 방법을 다시 검토한다. 이번 확인은 사이트 전체의 적법성 판단을 포함하지 않는다.

국내 기준은 [개인정보 보호법 제2조](https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1030669293), [제15조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1006183947), [제30조](https://www.law.go.kr/법령/개인정보보호법/제30조)와 [개인정보보호위원회의 자동 수집장치 안내](https://pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=10125)를 참고한다.
