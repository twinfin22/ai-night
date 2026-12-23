import type { OneActionPage, OneActionTutorialDay } from './course';

const screenshots: Record<string, { src: string; alt: string }[]> = {
  '17-1': [{ src: '/assets/tutorials/week4/screenshots/d17-file-attach-live.png', alt: 'Claude 앱의 파일 첨부 위치' }],
  '18-2': [{ src: '/assets/tutorials/week4/screenshots/d18-file-attach-live.png', alt: 'Claude 앱의 파일 첨부 위치' }],
  '19-1': [{ src: '/assets/tutorials/week4/screenshots/d19-gpters-official.png', alt: 'GPTers 공식 페이지' }, { src: '/assets/tutorials/week4/screenshots/d19-modulabs-official.png', alt: '모두의연구소 공식 페이지' }, { src: '/assets/tutorials/week4/screenshots/d19-koding-official.png', alt: 'Koding 공식 페이지' }],
  '19-2': [{ src: '/assets/tutorials/week4/screenshots/d19-modulet-official.png', alt: '모두레터 공식 페이지' }, { src: '/assets/tutorials/week4/screenshots/d19-aiground-official.png', alt: 'AI Ground 공식 페이지' }],
  '19-7': [{ src: '/assets/tutorials/automations/screenshots/d05-codex-automations-official.png', alt: 'Codex Automations 공식 화면' }, { src: '/assets/tutorials/automations/screenshots/d05-claude-schedule-official.png', alt: 'Claude 예약 작업 공식 화면' }],
};
const verified = '2026-07-16';
const official = (label: string, href: string, publisher: string, accessNote: string) => ({ label, href, publisher, verifiedAt: verified, accessNote });
const action = (day: number, index: number, title: string, description: string, prompt?: string): OneActionPage => ({
  id: `d${day}-action-${String(index).padStart(2, '0')}`, kind: 'ACTION', view: prompt ? 'PROMPT' : 'WORKBENCH', title, description, action: prompt ? '요청문을 복사해 AI 앱에서 실행하세요.' : '화면에 나온 일을 직접 해 보세요.', prompt,
  images: screenshots[`${day}-${index}`],
});
const start = (day: number, title: string, subtitle: string, outcome: string): OneActionPage => ({ id: `d${day}-start`, kind: 'START', view: 'FOCUS', title, subtitle, description: subtitle, action: '오늘 할 일을 확인한 뒤 시작해요.', outcome, flow: ['한 화면에서 한 가지씩 해요', 'AI 앱에서 실습해요', '마지막에 내 말로 회고해요'] });
const retro = (day: number, title: string): OneActionPage => action(day, 99, '오늘의 회고', '회고는 내 말로 직접 쓰세요. AI가 대신 쓰거나 평가하지 않고 내 답만 저장해요.', `오늘 ${day}일차 수업의 인간 회고만 진행해줘. 네가 회고 내용을 만들거나 평가하지 마. 아래 질문을 한 번에 하나씩 묻고, 내 답이 오기 전에는 다음 질문으로 넘어가지 마.\n\n1. 새롭게 할 수 있게 된 것은 무엇인가요?\n2. 막혔던 부분과 다음에 시도할 방법은 무엇인가요?\n3. 남아있는 궁금증 또는 새롭게 시도해보고 싶은 것은 무엇인가요?\n\n세 답을 모두 받은 뒤 현재 작업 폴더의 ai-study/daily_retro.md를 읽어. <!-- ai-study-day:${day} --> 마커 구역은 이번 답으로 교체하고, 다른 일차는 보존한 뒤 숫자 오름차순으로 정렬해. 내 답 외의 내용은 추측하지 마.`);
const day = (number: number, title: string, subtitle: string, outcome: string, items: [string, string, string?][]): OneActionTutorialDay => ({ day: number, week: 4, theme: '내 사업에 맞게 AI 쓰기', title, outcome, status: 'ready', appTrack: 'unified', time: '30분', experience: 'one-action', pages: [start(number, title, subtitle, outcome), ...items.map(([name, description, prompt], index) => action(number, index + 1, name, description, prompt)), retro(number, title)] });

const day17 = (): OneActionTutorialDay => {
  const result = day(17, '블로그 글을 써 보고 어색한 부분 고치기', '가게 소개와 상품 자료로 블로그 초안을 자동으로 만들고 결과를 직접 확인해요.', '실제 자료로 만든 게시물 초안과 오류를 고친 스킬', [
    ['실제 자료 3개를 첨부하세요', '가게 소개, 상품 정보, 기존 글 하나를 현재 대화에 첨부하세요.'],
    ['어제 만든 스킬을 한 번만 실행하세요', '첫 결과는 수정 전 글로 남겨 두세요.', '어제 만든 [스킬 이름 또는 파일 위치]를 사용해 방금 첨부한 가게 소개·상품 정보·기존 글 1개로 결과물을 한 번만 만들어줘. 없는 사실은 확인 필요로 표시해.'],
    ['결과에서 고칠 곳 3개를 표시하세요', '고칠 문장과 고쳐야 할 이유를 최대 세 줄로 적으세요.'],
    ['반복 실수를 막을 규칙 후보를 받으세요', '같은 문제가 반복되지 않도록 막는 규칙(가드레일) 후보만 받으세요.', '내가 표시한 문제 [고칠 곳 1~3]이 다시 생기지 않도록 가드레일 후보 5개를 제안해줘. 아직 결과나 스킬은 수정하지 마.'],
    ['실수를 막을 규칙 3개를 직접 고르세요', '내 가게에 꼭 필요한 규칙 세 개를 직접 정하세요.'],
    ['선택한 규칙으로 결과를 한 번 고치세요', '중간 초안은 건너뛰고 고친 최종 글만 한 번 받아요.', '내가 고른 가드레일 3개로 첫 결과를 자체 점검하고 고쳐줘. 중간 초안은 보여주지 마.'],
    ['수정 전후 결과를 비교하세요', '같은 자료로 만든 두 글에서 무엇이 달라졌는지 확인하세요. 지금은 글을 비교하고 스킬의 규칙은 바꾸지 마세요.', '첫 결과와 고친 결과를 같은 기준으로 비교해줘. 바뀐 문장·바뀐 이유·아직 사람이 확인할 항목만 표로 보여줘. 이 비교 단계에서는 스킬 파일을 바꾸지 마.'],
    ['오늘 고른 규칙으로 스킬을 고치세요', '기존 스킬에 내가 고른 규칙만 넣으세요.', '오늘 고른 가드레일 3개를 [스킬 파일 위치]에 반영해줘. 새 복사본을 만들지 말고 기존 파일만 고쳐.'],
  ]);
  const advanced: OneActionPage = {
    ...action(
      17,
      8,
      '선택 실습. 블로그 글 채점하고 고치기',
      '비교할 만한 기존 글 세 개가 없으면 이 실습은 건너뛰고 회고로 넘어가도 돼요.',
      `오늘 수선한 [스킬 이름 또는 파일 위치]로 블로그 글 합격 검사기를 진행해줘.

입력:
- 잘된 블로그 글 3개: [글 1], [글 2], [글 3]
- 새 주제: [오늘 쓸 블로그 주제]

진행 규칙:
1. 잘된 블로그 글 3개에서 실제로 확인되는 장점을 비교해 찾아줘. 도입·구조·말투·명확성을 포함하되, 글에 없는 장점은 만들지 마.
2. 찾은 장점으로 항목별 배점을 정하고, 배점 합계가 총 100점인 채점표를 만들어줘.
3. 오늘 수선한 스킬로 새 주제의 블로그 글을 작성하고, 만든 채점표로 엄격하게 채점해줘.
4. 95점은 수정 여부를 판단하는 참고값일 뿐 합격 확정이 아니다. 95점 미만이면 최대 2회만 수정하고 매번 같은 채점표로 재채점해. 두 번 수정한 뒤에는 점수와 상관없이 멈춰.
5. 사실을 지어내지 말고 확인이 필요한 내용은 표시해. 결과를 게시하거나 저장하지 마. 사람이 최종 승인한다.

마지막에는 아래 세 가지만 보여줘:
- 최종 글
- 항목별 점수와 근거
- 사람이 확인할 사실·말투·게시 적합성`,
    ),
    id: 'd17-advanced-check',
    officialLinks: [{
      label: '참고 원문',
      href: 'https://app.teams.100school.com/day/13/good-enough-never-is-b2c',
      publisher: '100 School',
      verifiedAt: '2026-07-27',
      accessNote: '로그인이 필요할 수 있어요. AI 야학 수업에 맞게 다시 쓴 실습이에요.',
    }],
  };

  return {
    ...result,
    time: '30분 + 선택 10분',
    pages: result.pages.flatMap((page) => page.id === 'd17-action-99' ? [advanced, page] : [page]),
  };
};

const day18 = (): OneActionTutorialDay => {
  const result = day(18, 'DIG로 내 사업 자료 읽고 할 일 정하기', '내 자료를 보여 주고(D) 사실을 확인해요(I). 이번 주에 할 일 하나를 정해요(G).', '자료를 보고 정한 이번 주 행동 1개', [
    ['개인정보를 빼고 자료 하나를 고르세요', '개인정보를 가린 내 파일이나 교육용 예시 파일 하나만 고르세요.'],
    ['D: 내 자료와 질문을 보여주세요', '파일 하나를 첨부하고 어떤 자료인지, 알고 싶은 게 무엇인지 설명하세요.', '이 파일은 [업종]의 [기간] [매출/주문/예약/리뷰] 자료입니다. 나는 [알고 싶은 질문]이 궁금합니다. 파일에 실제로 들어 있는 열과 기간만 알려줘.'],
    ['I: 사실·해석·추가 확인을 나누세요', '자료에서 확인한 변화와 가능한 해석, 다음에 확인할 자료를 구분해서 살펴보세요.', '위 파일에서 눈에 띄는 변화 3개를 찾아줘. 각 변화마다 ① 파일에서 확인한 사실(비교 대상·기간·근거 숫자) ② 가능한 해석(사실이 아님) ③ 다음에 확인할 자료를 나눠 표로 보여줘. 원인은 사실처럼 말하거나 추측하지 마.'],
    ['I: 내 장부와 실제 상황을 확인하세요', 'AI가 찾은 사실과 가능한 해석을 내 장부와 실제 상황에 대조해 보세요. 맞지 않는 해석은 빼고 더 확인할 항목으로 남겨요.'],
    ['G: 이번 주에 할 일 하나를 정하세요', '확인한 사실을 바탕으로 작은 행동 하나만 정하세요.', '확인한 사실만 바탕으로 이번 주에 해볼 행동 1개를 제안해줘. 내게 가능한 시간은 [예: 30분]이야. 근거가 부족하면 다음에 모을 자료 하나를 정해줘.'],
    ['DIG 결과를 한 화면에 정리하세요', '새로운 숫자나 차트는 추가하지 말고 D→I→G 결과만 정리하세요.', '지금까지 D→I→G 단계에서 확인한 내용만 사용해 ai-study/day18-dashboard.html을 완성해줘. 새로운 숫자나 차트는 추가하지 마.'],
    ['혼자 다시 해보기', '다른 자료에도 쓸 DIG 요청문을 저장하세요.', '내 사업 자료를 DIG 방식으로 같이 살펴보자. 자료와 확인할 것을 한 번에 하나씩 물어보고, 확인한 사실과 추가 확인할 것을 구분한 뒤 이번 주 행동 하나를 정하게 도와줘.'],
  ]);
  return {
    ...result,
    pages: result.pages.map((page) => page.id === 'd18-action-02' ? {
      ...page,
      description: '파일 하나를 첨부하고 어떤 자료인지, 알고 싶은 게 무엇인지 설명하세요. 아래 교육용 예시 파일을 내려받아 써도 돼요.',
      downloadLinks: [
        { label: '카페 매출 CSV', href: '/assets/tutorials/week4/samples/d18-cafe-sales-synthetic.csv' },
        { label: '소매 주문 CSV', href: '/assets/tutorials/week4/samples/d18-retail-orders-synthetic.csv' },
        { label: '미용실 예약 CSV', href: '/assets/tutorials/week4/samples/d18-salon-reservations-synthetic.csv' },
        { label: '매장 리뷰 CSV', href: '/assets/tutorials/week4/samples/d18-store-reviews-synthetic.csv' },
      ],
    } : page),
  };
};

const day19 = (): OneActionTutorialDay => {
  const title = 'AI 커뮤니티 찾아 꾸준히 배우기';
  const common = [
    { ...action(19, 1, '한국 AI 커뮤니티 3곳을 살펴보세요', 'GPTers, 모두의연구소, Koding의 공식 페이지를 살펴보세요.'), officialLinks: [
      official('GPTers', 'https://www.gpters.org/', 'GPTers', '가입 조건이나 유료 프로그램이 있을 수 있어요.'),
      official('모두의연구소', 'https://modulabs.co.kr/', '모두의연구소', '가입 조건이나 유료 프로그램이 있을 수 있어요.'),
      official('Koding', 'https://koding.kr/', 'Koding', '가입 조건이나 유료 프로그램이 있을 수 있어요.'),
    ] },
    { ...action(19, 2, '쉬운 AI 뉴스레터 3개를 살펴보세요', '모두레터, AI Ground, AI Matters의 공식 페이지를 읽어 보세요.'), officialLinks: [
      official('모두레터', 'https://page.stibee.com/subscriptions/181723', '모두레터', '이메일 구독이 필요해요.'),
      official('AI Ground', 'https://www.aiground.co.kr/#/portal/signup/free', 'AI Ground', '무료 가입 페이지예요. 이용 조건이 바뀔 수 있어요.'),
      official('AI Matters', 'https://aimatters.co.kr/subscribe/', 'AI Matters', '이메일 구독이 필요해요.'),
    ] },
    action(19, 3, '계속 볼 곳 하나를 고르세요', '공식 페이지를 살펴본 뒤 계속 보고 싶은 곳을 한 곳만 직접 고르세요. 이 수업 사이트에 답을 적을 필요는 없어요.', '내가 계속 보고 싶은 AI 학습 채널을 하나 고르려 해. 다음 후보의 차이를 쉬운 말로 비교하되, 실제 가입 여부나 가격은 모르면 추측하지 말고 공식 페이지 확인이 필요하다고 알려줘: [후보 이름].'),
    action(19, 4, '공식 페이지에서 가입하거나 구독하세요', '가입하거나 구독할 곳의 공식 페이지에 필요한 정보만 직접 입력하세요. 이 수업 사이트에는 입력란이 없어요.'),
    action(19, 5, '매주 보고 싶은 주제 3개를 정하세요', '관심 주제는 AI 앱에서 정리하세요. 이 수업 사이트에 적을 필요는 없어요.', '내 업종은 [업종]이고, 매주 배우고 싶은 AI 주제 세 개를 쉬운 말로 정리해줘. 내가 말하지 않은 관심사는 추측하지 마.'),
    action(19, 6, '요약 받을 요일과 시간을 정하세요', '실제로 읽을 수 있는 시간을 AI 앱에서 정하세요. 이 수업 사이트에 적을 필요는 없어요.', '나는 [요일] [시간]에 학습 요약을 읽을 수 있어. 이 일정이 무리 없는지 한 번만 확인하고, 예약 작업에 넣을 문장으로 정리해줘.'),
    action(19, 7, '예약 기능을 먼저 확인하세요', '선택한 앱에서 예약을 만들 수 있는지, 로그인이나 요금제, 관리자 설정 조건이 있는지 확인하세요. 예약 기능이 없으면 직접 실행하는 방법을 써요.', '지금 선택한 앱에서 학습 요약 예약 작업을 만들 수 있는지 먼저 확인해줘. 가능한 기능과 로그인·플랜·관리자 제한을 짧게 알려줘. 예약이 지원되지 않으면 내가 정한 [요일] [시간]에 이 채널의 새 내용을 한 번만 요약해 달라는 수동 실행 요청문과 직접 알림을 설정하는 방법만 보여줘. 예약이 만들어진 것처럼 말하지 말고, 저장·발송·계정 변경은 하지 마.'),
  ];
  const schedule = (track: 'codex' | 'claude', image: { src: string; alt: string }, link: ReturnType<typeof official>): OneActionPage => ({
    ...action(19, 8, '매주 핵심 요약을 예약하세요', `${track === 'codex' ? 'Codex Automations' : 'Claude Cowork의 Scheduled → New task'}에서 먼저 같은 조건으로 한 번 시험해 보세요. 결과를 확인한 뒤 내가 승인한 경우에만 예약을 만들어 목록, 다음 실행 시간, 수정과 일시 중지 위치를 확인하세요. 예약 기능이 없으면 앞 단계의 직접 실행 방법으로 마무리해요.`, '이 학습 채널의 최근 내용을 지금 한 번만 요약해 시험해줘. 출처 링크, 중복 여부, 내가 확인할 내용을 보여줘. 내가 승인하면 매주 [요일] [시간]에 같은 조건으로 요약하는 예약 작업을 만들어줘. 만든 뒤 예약 목록에서 이름·상태·다음 실행 시간을 확인하고, 수정·일시 중지 위치를 알려줘. 예약 기능이 지원되지 않으면 만들지 말고 수동 실행 요청문만 다시 보여줘.'),
    id: `d19-action-08-${track}`, track, images: [image], officialLinks: [link],
  });
  return {
    day: 19, week: 4, theme: '내 사업에 맞게 AI 쓰기', title, outcome: '가입하거나 구독한 학습 채널과 실천할 수 있는 학습 일정', status: 'ready', appTrack: 'unified', time: '30분', experience: 'one-action',
    pages: [start(19, title, '수업이 끝난 뒤에도 스스로 꾸준히 배울 곳과 시간을 정해요.', '가입하거나 구독한 학습 채널과 실천할 수 있는 학습 일정'), ...common,
      schedule('codex', { src: '/assets/tutorials/automations/screenshots/d05-codex-automations-official.png', alt: 'Codex Automations 공식 화면' }, official('Codex Automations', 'https://developers.openai.com/codex/app/automations', 'OpenAI', '로그인하거나 지원 요금제를 써야 할 수 있어요.')),
      schedule('claude', { src: '/assets/tutorials/automations/screenshots/d05-claude-schedule-official.png', alt: 'Claude 예약 작업 공식 화면' }, official('Claude Cowork 예약 작업', 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork', 'Anthropic', '로그인, 지원 요금제나 관리자 설정이 필요할 수 있어요.')),
      retro(19, title)],
  };
};

export const week4Days: OneActionTutorialDay[] = [
  day(16, '블로그 글을 반복해서 만드는 순서 정하기', '단계마다 할 일과 끝났는지 확인할 기준을 정해서 다음에도 그대로 쓸 블로그 글 자동 작성 스킬을 만들어요.', '내 사업에 맞는 콘텐츠 제작 스킬 1개', [
    ['내가 지금 하는 순서를 적으세요', '블로그 글 하나를 올릴 때 실제로 하는 일을 3~7개 적으세요.'],
    ['AI에게 작업 순서 3개를 제안받으세요', '내가 적은 순서를 바탕으로 서로 다른 작업 순서 3개를 제안받아요.', '나는 [업종]을 운영하고 [게시 채널]에 올릴 블로그 글을 반복해서 만들고 싶어. 내가 평소 하는 순서는 [내가 적은 작업 목록]이야. 이 내용을 바탕으로 콘텐츠 제작 공정 후보를 서로 다르게 3개 제안해줘.'],
    ['반복할 수 있는 작업 순서 하나를 고르세요', '다음에도 그대로 할 수 있는 작업 순서를 고르세요.', '나는 [번호]번 흐름을 선택할게. 이 흐름을 기준으로 계속 진행하자. 아직 스킬은 만들지 마.'],
    ['비슷한 스킬과 사례를 조사해 달라고 하세요', '실제로 확인한 사례에서 배울 점을 찾아 내 작업 순서를 다듬어요.', '방금 고른 공정과 비슷한 사례를 조사해줘. 실제로 확인한 이름·출처 링크·배울 점만 보여줘.'],
    ['내 작업에 적용할 방법만 고르세요', '내 작업 순서에 도움이 되는 내용만 직접 고르세요.'],
    ['각 단계의 일을 한 가지씩 정하세요', 'AI가 할 일, 내가 확인할 일, 다음 단계에 넘길 내용을 정하세요.', '선택한 공정을 단계별 작업표로 정리해줘. 각 단계마다 AI가 할 일, 내가 확인할 일, 다음 단계에 넘길 내용을 하나씩만 적어줘.'],
    ['결과를 확인할 규칙 3개를 고르세요', '내가 직접 확인할 수 있는 규칙 세 개를 고르세요.'],
    ['이 작업 순서를 다시 쓸 스킬로 저장하세요', '내가 정한 작업 순서와 규칙을 다음에도 실행할 수 있도록 파일로 저장하세요.', '지금까지 확정한 콘텐츠 제작 공정과 검수 규칙 3개를 재사용 가능한 스킬로 만들어 실제 파일로 저장해줘. 빠진 정보는 추측하지 말고 먼저 물어봐.'],
  ]),
  day17(),
  day18(),
  day19(),
  day(20, 'AI 야학 졸업을 축하해요!', '20일 동안 쌓은 기록을 돌아보고 다음 30일에 지킬 규칙과 작은 계획을 세워요.', '결과물 목록, 근거가 붙은 학습 진단, 다음 30일 활용 계획', [
    ['AI가 읽을 수 있는 기록을 찾으세요', 'AI가 지금 열 수 있는 대화 기록과 작업 파일만 목록으로 정리해 달라고 하세요.', 'AI가 지금 열 수 있는 대화 기록과 작업 파일, ai-study/daily_retro.md, 1~20일차 결과물을 찾아 목록으로 보여줘. 열 수 없는 기록은 파일처럼 읽었다고 말하지 마.'], ['돌아볼 기록을 직접 고르세요', 'AI가 실제로 읽을 수 있는 자료만 고르세요.'], ['20일 기록으로 내 학습 습관을 알아보세요', '잘한 점, 막혔던 점, 앞으로의 활용법을 실제 기록과 함께 살펴보세요.', '[선택한 기록 목록]만 읽고 내 20일 학습을 진단해줘. 각 항목에 근거 날짜·파일·결과물을 붙이고 근거가 부족하면 억지로 채우지 마.'], ['계속할 활용법 3개를 고르세요', '앞으로도 쓸 활용법 세 개를 직접 고르세요.'], ['다음 30일의 작은 계획을 정하세요', '고른 활용법 중 하나를 매주 해 볼 작은 행동으로 정하세요. 자동 예약은 만들지 마세요.', '내가 고른 활용법 [1~3개]과 실제로 가능한 시간 [요일·시간]만 사용해 다음 30일 계획을 만들어줘. 매주 할 작은 행동 1개, 첫 실행일, 결과를 확인할 방법, 막혔을 때의 수동 대안만 적어줘. 모르는 일정은 추측하지 말고 물어봐. 외부 예약·발송·파일 저장은 하지 마.'], ['업무 규칙 후보를 만드세요', '기록에서 반복해서 확인한 내용과 내가 고른 활용법만 업무 규칙 후보로 만드세요.', '선택한 기록의 반복 근거와 내가 고른 활용법 3개만 사용해 업무 지침 후보를 10개 이하로 만들어줘. 아직 파일이나 프로젝트 설정에는 저장하지 마.'], ['고른 업무 규칙을 쓰는 앱에 넣으세요', 'Codex는 현재 작업 폴더의 AGENTS.md, Claude Cowork는 현재 프로젝트의 Project instructions만 사용하세요. 다른 앱의 파일이나 설정은 바꾸지 마세요.', '먼저 내가 Codex와 Claude Cowork 중 어느 앱을 쓰는지 물어봐. Codex라면 승인한 규칙 [선택한 번호]만 현재 작업 폴더의 AGENTS.md에 반영하고, 저장 뒤 새 작업에서 적용되는지 확인해줘. Claude Cowork라면 승인한 규칙만 현재 프로젝트의 Project instructions 화면에 넣을 수 있게 최종 문안과 확인 절차를 보여줘. 어떤 경우에도 내가 승인하기 전에는 파일·프로젝트 설정을 바꾸지 마.'],
  ]),
];
