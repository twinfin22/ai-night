# AI 야학 20일 튜토리얼 UI 개선 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** AI를 처음 쓰는 소상공인이 기준 시트의 실습을 그대로 따라가면서, 무엇을 왜 하는지와 언제 다음으로 넘어갈지 혼자 판단할 수 있게 한다.

**Architecture:** 원래 사이트 커밋 `6f82195`에서 시작한다. 공통 Astro 화면과 CSS를 먼저 고치고, 기존 일차별 데이터에서는 원안 복원과 짧은 설명 보완에 필요한 부분만 편집한다. 이 문서는 이전 T1~T15 계획 전체를 대체한다.

**Tech Stack:** Astro 7, TypeScript, CSS, 기존 Vitest·Playwright 및 정적 검사, Bun 개발 서버. 새 의존성 없음.

**Spec:** [기준 시트 v0.1 260710](https://docs.google.com/spreadsheets/d/1aT28MPd8RuqsNzRwK77ZM2Zp5vZDKH7Bfgt59Aj2gqM/edit?gid=0#gid=0)의 제목·부제목·실습 내용과 아래 승인 범위를 함께 읽는다. 주차별 세부안은 화면과 프롬프트의 근거다. 시트 안의 [Codex 작성] 제안이나 과거 기획안 자체는 변경 승인 근거가 아니다.

## Global Constraints

- **사용자가 추가로 허용한 판단 범위** — 시트와 기존 사이트(6f82195)가 다르면, 초보자가 혼자 시작하기 쉽고 결과를 직접 확인하거나 실수에서 복구하기 좋은 기존 튜토리얼을 우선해도 된다. 이 기준이 아래 검수표의 세부 방식보다 우선한다. 예를 들어 1일차의 본인 업무 3줄 입력, 7일차의 개인정보를 가린 사본, 13일차의 원문 대조 후 같은 파일로 다시 확인하기를 살린다. 채택한 차이와 이유를 점검표에 한 줄씩 적는다. 수업 목표 대체·가상 실습 자료 추가·2일차 설정과 3일차 대화 순서 변경은 허용하지 않는다.
- 수업의 목표·순서·도구·실습·결과물은 유지한다. 일괄적인 업종 설정, 가상 사업 자료, 과제 축소, 새로운 필수 입력, 시간 변경, 외부 서비스 실행은 금지한다. 본인 업무를 넣을 빈칸과 원안의 좋은 요청·나쁜 요청 설명은 유지한다.
- 기존 작업 트리 c4ee는 그대로 둔다. `git diff 6f82195..2d4d6a4 -- src/components/OneActionTutorial.astro src/styles/tutorial-lesson.css`의 UI 변경만 참고할 수 있다. 이전 분기 전체나 일차별 원고·테스트 기대값을 가져오지 않는다.
- 하루 하나의 결과를 향해 한 화면에 행동 하나. 왼쪽은 이유와 행동, 오른쪽은 필요한 화면 또는 프롬프트다. 기본 화면에서 필수 행동을 바로 찾고 불필요한 설명만 펼쳐 본다. 작업 모드·승인 범위·개인정보 주의·교체할 값은 가리지 않는다.
- 기존 두 앱, 두 OS, 여섯 뷰, 일차 경로, 3일차부터 직접 쓰는 회고, 진도와 도움말을 보존한다. 수강생 파일은 AI 앱에서만 다루며 튜토리얼 사이트는 수집하지 않는다. 별도 홈페이지 모듈과 홍보물은 건드리지 않는다.
- 실제 파일이 필요한 실습 중 예제 파일을 제공했거나 제공하려 했던 지점에만 건너뛰기를 둔다. 7일차 원본, 12일차 녹음, 13일차 녹취록, 15일차 자료 확인 방식, 18일차 사업 자료가 대상이다. 해당 없는 수업·경로에서는 표시하지 않는다. 연습 녹음·대본·샘플 파일을 제공하지 않는다.

## Review Focus

1. 자료가 없는 사람이 건너뛰어도 완료되지 않고, 기존 진도와 재방문 위치가 보존된다. 작업 3.
2. 휴대폰·노트북에서 단계마다 버튼이 움직이거나 잘리지 않는다. 확대 시에도 내용에 접근한다. 작업 1·5.
3. 긴 요청문을 접어도 전문이 복사되고 거부 시 직접 선택하며, 다른 화면에 복사 상태가 남지 않는다. 작업 1.
4. 설치·로그인을 합쳐도 이미 설치한 사람과 처음 설치하는 사람 모두 올바른 화면에 도착한다. 작업 2.
5. 화면이 짧아져도 실습 대상·도구·완료 기준을 임의로 바꾸지 않는다. 작업 2·4·5.

## 20일 검수표

사용자가 확정한 1주차 세부 강의안 순서로 2일차 설정, 3일차 대화를 유지한다. 두 날의 첫 탭 열은 주제 기준으로 연결한다.

| 일차 | 시트 | 유지해야 할 수업과 확인할 결과 |
|---|---|---|
| 01 | C3:C5 | 앱 설치·가입 → ai-study에 본인 업무 자료 준비 → 폴더 지정 → 첫 대화에서 내 일 5줄을 읽고 사실과 추측 대조 |
| 02 | 1주차 14~22행 · E3:E5 | 모델·권한·사용량 확인 후 내 지침 초안 작성, 반영과 시험 |
| 03 | 1주차 23~29행 · D3:D5 | 목적·상황·결과물·조건으로 내 사업 5분 컨설팅 요청, 실행안 고르기 |
| 04 | F3:F5 | 브라우저와 Google Drive 연결, 자기 파일 요약에서 결정·할 일·확인 필요 구분 |
| 05 | G3:G5 | 관심 분야의 매주 월요일 뉴스 요약 예약, 시험·수정과 중지 위치 확인 |
| 06 | C12:C14 | 명확하게 지시하기와 AI가 스스로 검사하고 고치게 하기 |
| 07 | D12:D14 | 본인 표를 문서로 또는 문서를 슬라이드로 변환하고 원본 대조 |
| 08 | E12:E14 | 내 홈페이지 질문에 답하고 계획을 정해 PLAN.md 저장 |
| 09 | F12:F14 | 계획서와 디자인 선택을 바탕으로 제작하고 PC·모바일에서 결과 검토 |
| 10 | G12:G14 | GitHub 저장과 Vercel 배포, 공개 주소 확인·공유 안내. 사이트가 직접 공개하지 않는다 |
| 11 | C21:C23 | 회고에서 반복된 선호를 골라 앱별 지침에 반영하고 적용 확인 |
| 12 | D21:D23 | 클로바노트로 본인 회의 녹음을 글로 변환하고 원음과 대조해 녹취록 저장 |
| 13 | E21:E23 | 본인 녹취록을 정한 양식으로 정리하는 회의록 스킬 제작·검토·수정 |
| 14 | F21:F23 | 반복 업무를 고르고 BUILD 다섯 단계로 도우미 설계 및 시험 |
| 15 | G21:G23 | 시작 조건·범위·중단·사람의 확인을 정하고 예약 전 시운전 |
| 16 | C30:C32 | 블로그 제작 단계와 완료 기준을 정해 재사용할 스킬 설계 |
| 17 | D30:D32 | 본인 가게 소개·상품 정보·기존 글로 시운전하고 재발 방지 규칙 반영 |
| 18 | E30:E32 | 개인정보를 가린 내 자료로 DIG 진행, 사실 대조·이번 주 행동을 한 화면에 정리 |
| 19 | F30:F32 | 커뮤니티·뉴스레터를 찾아 가입·구독 및 주간 요약으로 꾸준히 배우기 |
| 20 | G30:G32 | 내 회고·작업 기록으로 강점과 막힌 점을 정리하고 앞으로 쓸 방법과 업무 규칙 선택 |

12~13일차는 사용자가 확인한 제목·부제목과 3주차 세부 강의안 순서를 따른다. 12일차 메모에 있는 별도 녹음 숙제를 추가하지 않는다. 시트와 현재 결과물이 이미 맞는 부분은 그대로 둔다. 근거가 충돌하면 다른 수업까지 고치지 말고 차이를 보고한다.

## 실행 순서

각 작업은 지정 파일의 변경만 선별해 `git diff --cached --check` 후 로컬 커밋한다. 화면 검사는 내장 브라우저와 `bun run dev`로 한다. 직접 Chrome이나 Playwright 브라우저 실행은 별도 승인 전에는 하지 않는다. E2E 코드 수집과 실제 실행을 구분한다. 계정 연결·실제 예약·공유·배포·푸시·병합은 실행하지 않는다.

### Task 1. 공통 화면의 고정 이동과 프롬프트

**Files** — `src/components/OneActionTutorial.astro`, `src/styles/tutorial-lesson.css`, `tests/e2e/one-action-layout.spec.ts`, `tests/e2e/one-action-regression.spec.ts`.
**Interfaces** — 기존 `OneActionPage`를 받아 `[data-guide-content]`, `[data-visual]`에 출력한다. `[data-lesson]`에 현재 `data-step-id`를 기록한다.

- [ ] 1. 두 화면 크기에서 짧은 설명→설치→프롬프트→긴 회고를 이동하며 아래 단언을 각각 검사한다. 첫 위치는 각 화면 크기와 버튼별로 새로 저장한다.

```ts
expect(Math.abs(rect.y - first.y)).toBeLessThanOrEqual(1)
expect(Math.abs(rect.x - first.x)).toBeLessThanOrEqual(1)
expect(rect.y + rect.height).toBeLessThanOrEqual(viewport.height)
await expect(page.locator('[data-visual] .visual-prompt [data-copy]')).toHaveCount(1)
await expect(page.locator('[data-support-details] [data-copy]')).toHaveCount(0)
```

- [ ] 2. 개발 서버에서 변경 전 1일차 Claude 설치와 폴더 요청 단계를 열어 이동·분리된 복사 위치를 기록한다.
- [ ] 3. 헤더·가변 본문·하단 이동을 100dvh 안에 배치한다. 도움·진도·이전·다음의 자리를 유지하고 공식 링크를 왼쪽 행동 옆으로 옮긴다. 출처·추가 설명·긴 목차는 토글, 빈 패널은 제거한다. 좁은 화면과 확대 시에는 본문만 필요에 따라 스크롤한다.
- [ ] 4. `promptVisual(page: OneActionPage): string`이 ‘AI 앱에 붙여넣을 프롬프트’·‘프롬프트 복사’·복사 상태·본문을 한 카드에 담게 한다. 긴 글은 전체 보기 제공, 교체 값은 기본 안내에 노출한다. 복사는 항상 원본 `page.prompt` 전문이다. 창 이동과 붙여넣기 방법을 짧게 안내한다.
- [ ] 5. 해당 두 spec을 `npm run test:e2e -- one-action-layout one-action-regression --list`로 수집하고 내장 브라우저에서 위치·복사·토글·키보드 복귀를 검사한다. 거부·늦은 응답은 별도 테스트로 직접 선택 가능 여부와 다음 단계 오염 방지를 확인한다.
- [ ] 6. `git commit -m "fix(tutorials): anchor navigation and group prompts with copy controls"`

### Task 2. 설치부터 첫 대화까지 목적을 보존하며 간소화

**Files** — `src/data/course-week1.ts`, `src/data/week1-screenshot-manifest.json`, `public/assets/tutorials/setup/`, `src/lib/tutorial-progress.ts`, `tests/unit/course-week1.test.ts`, `tests/unit/tutorial-progress.test.ts`, `tests/e2e/week1.spec.ts`.
**Interfaces** — 기존 단계 ID를 유지하고 합쳐진 단계만 앱별 ID로 연결한다. 기존 `readTutorialPosition` 경로에서 복원한다.

- [ ] 1. 현재 일차의 `pages`로 아래를 검사한다. 과거 준비·로그인 ID 복원과 이미 설치한 경우도 고정한다.

```ts
expect(pages.some(p => p.id === 'd01-prep' || p.id === 'd01-signin')).toBe(false)
const first = pages.find(p => p.id === 'd01-first-prompt')!
expect(first.prompt).toContain('5줄')
expect(first.description).toMatch(/사실|추측/)
expect(pages.filter(p => p.id.startsWith('d01-folder-'))).toHaveLength(2)
```

- [ ] 2. `node_modules/.bin/vitest run tests/unit/course-week1.test.ts tests/unit/tutorial-progress.test.ts`에서 준비 장표와 설명 검사 실패를 확인한다.
- [ ] 3. 설치 준비는 첫 화면과 공식 다운로드에, 로그인은 앱 열림 확인에 합친다. 설치돼 있으면 앱 확인으로 이동하는 링크를 둔다. 결제 금지와 인증번호 보호 문구를 해당 행동 옆에 남긴다. 이전 ID는 선택 앱 다운로드와 앱 확인으로 각각 이어 준다.
- [ ] 4. Mac Finder와 Windows 탐색기의 문서 → 새 폴더 → ai-study가 보이는 비식별 실제 캡처를 우선 사용한다. 확보하지 못한 환경은 ‘설명용 도해’라고 표시한 경로·메뉴·완성 상태 그림과 글 안내를 제공한다. 빈 폴더 아이콘이나 다른 OS의 캡처를 쓰지 않는다. 확대와 대체 문구를 확인한다.
- [ ] 5. 폴더 지정 후 제목을 ‘AI가 내 일을 제대로 이해했는지 확인해 봐요’로 바꾼다. ‘방금 고른 자료를 다섯 줄로 요약하면 틀린 부분을 금방 찾을 수 있어요. 답을 읽고 자료에서 확인한 사실과 AI의 추측을 구분해 보세요.’를 안내한다. 원래 자료·수정 금지·5줄 요청·정정 단계를 유지한다.
- [ ] 6. 같은 Vitest 명령 통과 후 두 앱과 두 OS에서 폴더·대화·이전 진도를 확인한다. `git commit -m "fix(tutorials): explain the first folder conversation and combine setup screens"`

### Task 3. 본인 파일로 진행하거나 해당 실습 건너뛰기

**Files** — `src/data/course.ts`, `src/data/course-week2.ts`, `src/data/course-week3.ts`, `src/data/course-week4.ts`, `src/components/OneActionTutorial.astro`, `tests/unit/course-week3-week4.test.ts`, `tests/e2e/one-action-regression.spec.ts`.
**Interfaces** — `OneActionPage.skipLabel?: string`이 있는 준비 화면에서만 `dayPath(day + 1)`로 가는 일반 링크를 렌더링한다. 15일차는 자료가 필요할 때만 쓸 수 있도록 조건을 문구로 명시한다. 새 선택 설문은 만들지 않는다.

- [ ] 1. 아래 단언에 더해 건너뛰기 전후 완료 목록이 동일하고 12→13→14일차 이동과 재진입이 가능해야 한다.

```ts
const days = courseDays.filter((d): d is OneActionTutorialDay => d.experience === 'one-action')
expect(days.filter(d => d.pages.some(p => p.skipLabel)).map(d => d.day)).toEqual([7,12,13,15,18])
expect(JSON.stringify(days.map(d => d.pages))).not.toMatch(/week4\/samples\/|가상 회의 대본|packing\.txt|pickup-practice\.txt/)
```

- [ ] 2. `node_modules/.bin/vitest run tests/unit/course-week3-week4.test.ts`에서 누락된 링크와 기존 자료를 확인한다.
- [ ] 3. 시작 또는 첫 자료 준비 화면에 필요한 본인 자료를 한 줄로 알린다. 12일차는 ‘녹음 파일이 없어요 · 13일차로’ 링크를 클로바노트 로그인 전에 보인다. 13일차는 보유한 녹취록으로 독립 진입한다. 15일차는 본인 자료를 사용하는 시험 앞에, 7·18일차는 본인 자료 선택 전에 둔다. 완료 저장 함수는 부르지 않는다.
- [ ] 4. 가상 대본 낭독·연습 녹음 지시와 예제 다운로드를 없앤다. 18일차 CSV 4개는 `public/assets/tutorials/week4/samples/`에서 `tests/fixtures/week4/`로 옮겨 테스트 전용으로 유지한다. 기존 파일 검사와 원본 대조·개인정보 주의는 보존한다.
- [ ] 5. 위 Vitest 재실행과 브라우저 검증에서 대상 외 링크 0개, 완료 기록 변화 0건, 본인 자료 경로 정상 진행을 확인한다. `git commit -m "fix(tutorials): allow skipping file exercises without marking completion"`

### Task 4. 일차별 원안 대조와 필요한 차이만 복원

**Files** — `src/data/course-week1.ts`~`src/data/course-week4.ts`, `tests/unit/one-action-view-contract.test.ts`, `docs/tutorials/content-inventory.md`. 제목이 노출되는 `src/components/LearningStart.astro`와 `src/pages/tutorials/index.astro`는 불일치할 때만 맞춘다.
**Interfaces** — `courseDays: CourseDay[]`의 실제 노출 페이지·일차 제목·결과를 위 20행과 연결한다. 2주차 원본 39행과 출처, 모든 앱 분기, 기존 ID를 보존한다.

- [ ] 1. 위 표에 실제 단계 ID·근거·유지/짧은 설명 보완/원안 복원 사유를 하루 한 줄씩 점검표에 남긴다. 앱별로 목적과 결과를 증명하는 기존 문구를 찾아 20일별 단언으로 만든다. 예를 들어 아래처럼 실제 표시 필드만 검사한다.

```ts
expect(days.map(d => d.day)).toEqual(Array.from({length:20}, (_,i) => i+1))
const visible = (n: number) => days[n-1].pages.map(p => [p.title,p.description,p.action,p.prompt].join(' ')).join(' ')
expect(visible(12)).toContain('클로바노트')
expect(visible(13)).toMatch(/회의록.*스킬/s)
expect(visible(18)).toMatch(/DIG.*대시보드/s)
expect(days.map(d => visible(d.day)).join(' ')).not.toMatch(/꽃집|꽃다발/)
```

- [ ] 2. `node_modules/.bin/vitest run tests/unit/one-action-view-contract.test.ts`로 누락을 확인한다. 이미 일치한 원고는 바꾸지 않는다.
- [ ] 3. 시트에 명시된 실습에서 빠진 내용만 복원한다. 특히 대화 수업의 사업 5분 컨설팅, 5일차 월요일 예약, 10일차 공개, 16~17일차 스킬 제작·시험, 20일차 회고 기반 규칙 점검을 확인한다. 설명이 중복되면 합치고 긴 용어는 토글로 옮긴다. 모든 원고를 동일한 이야기나 새 양식으로 재작성하지 않는다.
- [ ] 4. `npm run test:unit` 통과와 20행 대조를 확인한다. `git commit -m "fix(tutorials): preserve the spreadsheet objectives across all lessons"`

### Task 5. 학습자가 보는 화면에서 검증

**Files** — `tests/e2e/one-action-layout.spec.ts`, `tests/e2e/one-action-regression.spec.ts`, `docs/tutorials/environment-verification.md`. 기존 `scripts/verify-tutorial-contracts.mjs`를 실행한다.
**Interfaces** — 일차별 `[data-step-id]`와 두 버튼·필수 행동 영역의 실제 좌표를 사용한다.

- [ ] 1. 20일 순회 검사에서 1366×768과 390×844 각각 기본 화면과 복사 후를 검사한다. 숨겨진 잘림도 검출한다. `expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(innerHeight + 1)`과 본문 내부 초과·겹침·버튼별 위치 검사를 함께 둔다.
- [ ] 2. 긴 프롬프트·전체 목차·이미지 확대를 열고 닫아 키보드 초점과 위치를 확인한다. 7일차 두 분기와 앱·OS별 경로, 건너뛰기·뒤로 가기·기존 진도 복원을 별도로 확인한다. 실패하면 해당 컴포넌트와 CSS의 원인을 고치고 재검한다.
- [ ] 3. `npm run test:unit`, `npm run build`, `npm run verify:tutorials`, `npm run test:e2e -- --list`, `git diff --check 6f82195`를 실행한다. 미실행은 미실행으로 기록한다.
- [ ] 4. `bun run dev`로 새 작업 트리의 전용 포트를 유지한다. 내장 브라우저에서 두 크기로 20일을 실제 순회하고 일차·기기·경로·화면 수·실패 위치·캡처 미확보 환경과 실사용자 미검증을 구분하여 기록한다. 기존 c4ee 서버를 결과로 보고하지 않는다.
- [ ] 5. `git commit -m "test(tutorials): record curriculum and viewport regression checks"` 후 변경 목록, 실제 검증 수치, 로컬 URL, 남은 차이를 감독 세션에 전달한다. 머지·배포는 하지 않는다.
