import type { OneActionPage, OneActionTutorialDay } from './course';

const retro = (day: number, title: string): OneActionPage => ({
  id: `d${String(day).padStart(2, '0')}-retro`, kind: 'RETRO', view: 'WORKBOOK',
  title: '오늘 회고를 남겨 봐요',
  description: 'AI가 질문하면 하나씩 내 말로 답해요. 오늘 기록만 바꿔요.',
  action: '아래 요청문을 복사해 AI와 회고를 시작해요.',
  prompt: `오늘 ${day}일차 수업 회고를 정리해줘. 수업 제목은 “${title}”이야.\n\n아래 질문을 쉬운 말로 한 번에 하나씩 물어봐. 내가 답하지 않은 내용은 추측하지 마.\n1. 새롭게 할 수 있게 된 것\n2. 막혔던 부분과 해결 방법 또는 다음에 시도할 방법\n3. 남아 있는 궁금증 또는 새롭게 시도하고 싶은 것\n\n답을 모두 받으면 ai-study/daily_retro.md를 읽어. “## ${day}일차 수업” 구역이 있으면 그 구역만 이번 답변으로 덮어쓰고, 없으면 일차 순서에 맞춰 추가해. 다른 일차 기록은 바꾸지 마. AI가 회고를 대신 쓰거나 평가하지 마. 저장 뒤 파일 경로와 “${day}일차 회고 저장 완료”만 알려줘.`,
});

const start = (day: number, title: string, subtitle: string, outcome: string, flow: string[]): OneActionPage => ({
  id: `d${String(day).padStart(2, '0')}-start`, kind: 'START', view: 'FOCUS', title: '오늘 할 일을 먼저 살펴봐요',
  subtitle, description: `‘${title}’ 수업을 시작해요.`, action: '오늘 만들 결과와 순서를 확인하고 한 화면씩 따라 해요.', outcome, flow,
});

const checkedAt = '2026-07-16';
const desktopInstallLinks = {
  codex: [{ label: 'ChatGPT 데스크톱 공식 다운로드', href: 'https://openai.com/chatgpt/desktop/', publisher: 'OpenAI', verifiedAt: '2026-09-29', accessNote: 'macOS·Windows 지원 여부와 로그인·플랜 조건을 다운로드 화면에서 확인하세요.' }],
  claude: [{ label: 'Claude 공식 다운로드', href: 'https://claude.ai/download', publisher: 'Anthropic', verifiedAt: '2026-09-29', accessNote: 'macOS·Windows 종류와 로그인·플랜 조건을 다운로드 화면에서 확인하세요.' }],
};
const chatgptChromeLinks = [
  { label: 'ChatGPT Chrome 안내', href: 'https://learn.chatgpt.com/docs/chrome-extension', publisher: 'OpenAI', verifiedAt: checkedAt, accessNote: '로그인·플랜·관리자 제한을 확인하세요.' },
  { label: 'ChatGPT 확장', href: 'https://chromewebstore.google.com/detail/chatgpt/hehggadaopoacecdllhhajmbjkdcmajg', publisher: 'OpenAI', verifiedAt: checkedAt, accessNote: 'Chrome 웹 스토어 로그인과 설치 권한이 필요할 수 있어요.' },
];
const claudeChromeLinks = [
  { label: 'Claude in Chrome 안내', href: 'https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome', publisher: 'Anthropic', verifiedAt: checkedAt, accessNote: '로그인·플랜·관리자 제한을 확인하세요.' },
  { label: 'Claude 확장', href: 'https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn', publisher: 'Anthropic', verifiedAt: checkedAt, accessNote: 'Chrome 웹 스토어 로그인과 설치 권한이 필요할 수 있어요.' },
];
const codexAutomationLinks = [
  { label: 'Codex Automations', href: 'https://developers.openai.com/codex/app/automations', publisher: 'OpenAI', verifiedAt: checkedAt, accessNote: '로그인과 사용 가능한 플랜을 확인하세요.' },
];
const claudeScheduleLinks = [
  { label: 'Claude Cowork 예약 작업', href: 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork', publisher: 'Anthropic', verifiedAt: checkedAt, accessNote: '로그인·플랜·관리자 제한을 확인하세요.' },
];

export const week1Days: OneActionTutorialDay[] = [
  {
    day: 1, week: 1, theme: 'AI 처음 시작하기', title: 'AI 앱 설치하고 작업 폴더 만들기', outcome: '로그인한 AI 앱, ai-study 폴더, 내 일을 설명한 5줄', status: 'ready', appTrack: 'both', time: '30분', experience: 'one-action',
    pages: [
      start(1, 'AI 앱 설치하고 작업 폴더 만들기', '선택한 AI 앱과 컴퓨터 종류를 확인해요. 휴대폰으로 안내를 읽을 수 있지만 앱 설치와 폴더 만들기는 컴퓨터에서 해 주세요.', 'AI 앱과 ai-study 폴더, 내 일을 설명한 5줄', ['앱 설치와 로그인', 'ai-study 폴더 만들기', '연습 파일이나 내 일 3줄 준비하기', '앱에서 폴더 열고 5줄 답변 확인하기']),
      { id: 'd01-codex-download', kind: 'ACTION', view: 'SPOTLIGHT', track: 'codex', title: 'Codex용 ChatGPT 앱을 설치해요', description: '공식 다운로드 화면에서 내 컴퓨터에 맞는 앱을 받으세요.', action: '결제하지 말고 ChatGPT 앱을 설치해요.', jump: { label: '이미 설치했어요', targetId: 'd01-app-check' }, image: { src: '/assets/tutorials/week1/d01-codex-download-official.png', alt: 'ChatGPT 데스크톱 앱 공식 다운로드 화면' }, officialLinks: desktopInstallLinks.codex },
      { id: 'd01-claude-download', kind: 'ACTION', view: 'SPOTLIGHT', track: 'claude', title: 'Claude 앱을 설치해요', description: '공식 다운로드 화면에서 내 컴퓨터에 맞는 앱을 받으세요.', action: '결제하지 말고 Claude 앱을 설치해요.', jump: { label: '이미 설치했어요', targetId: 'd01-app-check' }, image: { src: '/assets/tutorials/week1/d01-claude-download-official.png', alt: 'Claude 앱 공식 다운로드 화면' }, officialLinks: desktopInstallLinks.claude },
      { id: 'd01-app-check', kind: 'ACTION', view: 'FOCUS', title: '앱을 열고 로그인해요', description: '기존 계정으로 로그인하세요. 계정이 없으면 앱에서 먼저 가입하세요.', action: 'ChatGPT에서는 Codex를, Claude에서는 Cowork를 열고 새 작업 화면이 보이면 다음으로 가세요.', supporting: '비밀번호와 인증번호는 AI에게 보내지 마세요. 결제를 요청하면 멈추세요.' },
      { id: 'd01-folder-macos', kind: 'ACTION', view: 'WORKBENCH', platform: 'macos', title: 'Mac에 ai-study 작업 폴더를 만들어요', description: 'Finder에서 문서를 열고 위쪽 파일 메뉴에서 새로운 폴더를 선택하세요.', action: '이름에 ai-study를 입력하고 Return 키를 누르세요.', supporting: '문서 안에 ai-study 폴더가 보이면 됐어요. AI에게 맡기기 전에 폴더 안의 자료를 먼저 확인하세요.', image: { src: '/assets/tutorials/setup/d01-folder-macos.svg', alt: '설명용 도해 · Mac Finder의 문서에서 파일 → 새로운 폴더를 선택하고 새 폴더 이름을 ai-study로 바꿔요.' } },
      { id: 'd01-folder-windows', kind: 'ACTION', view: 'WORKBENCH', platform: 'windows', title: 'Windows에 ai-study 작업 폴더를 만들어요', description: '파일 탐색기에서 문서를 열고 빈 곳을 마우스 오른쪽 버튼으로 눌러 새로 만들기 → 폴더를 고르세요.', action: '새 폴더 이름에 ai-study를 입력하고 Enter 키를 누르세요.', supporting: '문서 안에 ai-study 폴더가 보이면 됐어요. AI에게 맡기기 전에 폴더 안의 자료를 먼저 확인하세요.', image: { src: '/assets/tutorials/setup/d01-folder-windows.svg', alt: '설명용 도해 · Windows 파일 탐색기의 문서에서 새 폴더를 만들려면 빈 곳을 오른쪽 클릭하고 새로 만들기 → 폴더를 선택해요. 문서 안에 ai-study 폴더가 생겨요.' } },
      { id: 'd01-practice-material', kind: 'ACTION', view: 'FOCUS', title: '안전한 연습 자료를 준비해요', description: '개인정보가 없는 연습 파일 하나를 ai-study 폴더에 넣거나 내 일을 직접 3줄로 적어요. 고객 이름, 전화번호, 실제 주문 내용은 넣지 마세요.', action: '연습 파일이나 내 일을 설명한 3줄을 준비해요.' },
      { id: 'd01-codex-open-folder', kind: 'ACTION', view: 'PROMPT', track: 'codex', title: 'Codex에서 작업 폴더를 열어요', description: '컴퓨터의 ai-study 폴더를 Codex 작업으로 열어요. AI가 폴더를 찾지 못하면 경로만 알려 달라고 하고 다른 폴더는 열지 마세요.', action: '요청문을 복사해 ai-study 폴더를 열어요.', prompt: '현재 컴퓨터에서 ai-study 작업 폴더를 Codex 작업으로 열 수 있게 안내해줘. 먼저 열려는 폴더 경로를 보여주고 내가 확인하면 그 폴더만 열어줘. 폴더 안 파일은 아직 수정·삭제하지 마.' },
      { id: 'd01-claude-open-folder', kind: 'ACTION', view: 'PROMPT', track: 'claude', title: 'Claude Cowork에서 작업 폴더를 열어요', description: '컴퓨터의 ai-study 폴더를 지금 쓰는 Claude Cowork 프로젝트에서 열어요. 폴더에 접근할 수 있는지 화면에서 확인하기 어렵다면 실제로 할 수 있는 일만 알려 달라고 하세요.', action: '요청문을 복사해 ai-study 폴더에 접근할 수 있는지 확인해요.', prompt: '현재 Claude Cowork 프로젝트에서 ai-study 작업 폴더를 읽을 수 있는지 확인해줘. 먼저 열려는 폴더 경로와 가능한 작업만 보여주고 내가 확인하면 그 폴더만 열어줘. 폴더 안 파일은 아직 수정·삭제하지 마.' },
      { id: 'd01-first-prompt', kind: 'ACTION', view: 'PROMPT', title: 'AI가 내 일을 제대로 이해했는지 확인해 봐요', description: '방금 고른 자료를 다섯 줄로 요약하면 틀린 부분을 금방 찾을 수 있어요. 답을 읽고 자료에서 확인한 사실과 AI의 추측을 구분해 보세요.', action: '요청문을 복사해 방금 폴더를 연 대화에 붙여넣으세요.', supporting: '파일이 없으면 대괄호 안을 내 일 3줄로 바꿔 주세요. 연습 파일이 있으면 ‘내 일 3줄’과 그 아래 세 항목을 지우세요.', prompt: 'ai-study 폴더에 개인정보 없는 연습 파일이 있으면 그 파일을 살펴봐. 파일이 없으면 아래에 내가 적은 내 일 3줄만 바탕으로 봐.\n\n내 일 3줄:\n1. [내가 하는 일]\n2. [주로 돕는 사람]\n3. [요즘 가장 자주 하는 일]\n\n내가 어떤 일을 하는 사람인지 처음 보는 사람도 이해할 수 있게 5줄로 설명해줘. 자료에서 확인한 사실과 네 추측을 구분하고, 개인정보나 고객정보가 보이면 외부로 보내지 말고 먼저 알려줘. 파일은 수정하거나 삭제하지 마.' },
      { id: 'd01-check', kind: 'ACTION', view: 'FOCUS', title: '첫 대화를 확인해요', description: 'AI가 내 일을 설명했는지 살펴봐요. 추측과 사실을 구분했는지도 확인하세요.', action: '답에서 고칠 부분 하나를 알려 주세요.' },
      { id: 'd01-finish', kind: 'ACTION', view: 'FOCUS', title: '오늘 만든 것을 확인해요', description: '앱에 로그인하고 ai-study 폴더를 만들었어요. 내 자료와 AI가 쓴 다섯 줄을 나란히 놓고 읽어 봤어요.', action: '다음 수업으로 넘어갈 준비를 해요.' },
    ],
  },
  {
    day: 2, week: 1, theme: 'AI 처음 시작하기', title: '나에게 맞게 AI 설정하기', outcome: '내 앱의 기본 설정과 앱별 업무 지침 초안', status: 'ready', appTrack: 'both', time: '30분', experience: 'one-action',
    pages: [
      start(2, '나에게 맞게 AI 설정하기', '모델, 권한, 사용량을 확인하고 내 업무 지침을 만들어요. 사용할 앱에서 지침을 적용하는 위치도 확인해요.', '앱별 업무 지침 초안', ['기본 설정 확인하기', '사용량 읽어 보기', '지침 초안 만들기', '선택한 앱에서 지침이 적용되는지 확인하기']),
      { id: 'd02-model', kind: 'ACTION', view: 'WORKBENCH', title: '모델과 승인 설정을 확인해요', description: '지금 보이는 이름과 선택지만 확인하세요. 새 결제를 하거나 위험한 설정을 바꾸지 마세요.', action: '설정 화면을 열어 보고 닫아요.', supporting: '계정마다 메뉴 이름이 다를 수 있어요. 화면에 표시된 선택지만 확인하면 돼요.' },
      { id: 'd02-codex-usage', kind: 'ACTION', view: 'SPOTLIGHT', track: 'codex', title: 'Codex 사용량을 확인해요', description: '현재 사용량과 언제 초기화되는지 확인해요.', action: 'Usage 화면을 확인하고 닫아요.', image: { src: '/assets/tutorials/week1/d02-codex-usage-live.png', alt: 'Codex 사용량 설정 화면' } },
      { id: 'd02-claude-usage', kind: 'ACTION', view: 'SPOTLIGHT', track: 'claude', title: 'Claude 사용량을 확인해요', description: '사용량이 표시되는 계정이라면 현재 한도를 확인해요.', action: '사용량 화면을 읽어 보고 닫아요.', image: { src: '/assets/tutorials/week1/d02-claude-usage-official.png', alt: 'Claude Code 사용량 화면' } },
      { id: 'd02-instructions', kind: 'ACTION', view: 'PROMPT', title: '프로젝트 지침 초안을 만들어요', description: 'AI가 하나씩 묻는 질문에 아는 내용만 답하세요.', action: '요청문을 복사해요.', prompt: 'ai-study 프로젝트에서만 쓸 프로젝트 지침 초안을 함께 만들자. 질문은 한 번에 하나씩, 최대 4개만 해줘. 자주 맡길 일, 원하는 답변 형식, 정보가 부족할 때 물어볼 것, 파일 수정이나 발송 전에 승인받을지를 물어봐. 민감한 정보는 묻지 마. 파일을 만들거나 저장하지 말고 6줄 이내 초안만 보여줘.' },
      { id: 'd02-review', kind: 'ACTION', view: 'COMPARISON', title: '초안을 점검해요', description: '잘못된 정보가 있는지, 내 승인 없이 할 행동이 적혀 있는지 살펴봐요.', action: '고칠 문장만 골라 봐요.', comparison: [{ label: '남길 것', content: '쉬운 말, 확인 질문, 승인 전 행동 중단' }, { label: '뺄 것', content: '비밀번호, 확정되지 않은 숫자, 자동 실행 약속' }] },
      { id: 'd02-save-codex', kind: 'ACTION', view: 'PROMPT', track: 'codex', title: 'Codex 지침을 AGENTS.md에 반영해요', description: '점검한 초안은 현재 Codex 작업 폴더의 AGENTS.md에만 넣어요. 저장하기 전에 내용과 경로를 확인하고 승인하세요.', action: '요청문을 복사해 AGENTS.md를 업데이트해요.', prompt: '방금 점검한 업무 지침 초안을 현재 작업 폴더의 AGENTS.md에만 반영해줘. 먼저 파일 경로와 최종 내용을 보여주고 내가 승인하면 그 파일만 만들거나 갱신해. 다른 파일은 수정하지 마. 저장 뒤 새 작업에서 적용되는지 확인할 방법을 알려줘.' },
      { id: 'd02-save-claude', kind: 'ACTION', view: 'PROMPT', track: 'claude', title: 'Claude Cowork 프로젝트 지침에 반영해요', description: '최종 문안을 읽고 괜찮으면 지금 쓰는 Claude Cowork 프로젝트의 Project instructions에만 직접 붙여넣고 저장하세요.', action: '요청문으로 최종 문안을 받아 지금 프로젝트에 반영해요.', prompt: '방금 점검한 업무 지침 초안을 현재 Claude Cowork 프로젝트의 Project instructions에 넣을 최종 문안으로 보여줘. 먼저 현재 프로젝트인지와 적용 위치를 확인하고, 내가 승인하기 전에는 설정이나 파일을 바꾸지 마. 승인 뒤 새 작업에서 지침이 적용되는지 확인하는 방법을 알려줘.' },
      { id: 'd02-test', kind: 'ACTION', view: 'PROMPT', title: '적용 여부를 새 작업에서 확인해요', description: '안전한 질문으로 새 작업에도 지침이 적용되는지 확인해요. Codex라면 지금 작업 폴더의 AGENTS.md를, Claude Cowork라면 지금 프로젝트의 Project instructions를 확인하세요.', action: '요청문을 복사해 지침이 적용됐는지만 확인해요.', prompt: '이 작업에 적용되는 업무 지침을 바꾸지 말고, 쉬운 말·확인 질문·승인 전 행동 중단 규칙이 적용되는지 안전한 예시로만 보여줘. 실제 파일 수정·삭제·발송은 하지 마.' },
      { id: 'd02-finish', kind: 'ACTION', view: 'FOCUS', title: '내 설정을 정리해요', description: '다음 수업에도 오늘 정한 지침을 쓸 수 있어요.', action: '나중에 지침을 다시 열 수 있는지 확인해요.' },
    ],
  },
  {
    day: 3, week: 1, theme: 'AI 처음 시작하기', title: 'AI와 대화하는 방법', outcome: '내 사업에 맞게 한 번 고친 실행안 1개', status: 'ready', appTrack: 'unified', time: '25분', experience: 'one-action',
    pages: [
      start(3, 'AI와 대화하는 방법', '내 사업의 고민을 AI와 5분 동안 상담해요. 제안 중 하나를 골라 지금 할 수 있게 다듬어 봐요.', '내 사업에 맞게 한 번 고친 실행안 1개', ['좋은 요청 살펴보기', '내 사업의 고민 정하기', '5분 컨설팅 받기', '실행안 하나 골라 고치기']),
      { id: 'd03-four-parts', kind: 'ACTION', view: 'COMPARISON', title: '좋은 요청에 들어갈 네 가지를 알아봐요', description: '목적, 상황, 결과물, 조건을 구분해서 알려 주면 AI가 추측할 일이 줄어요.', action: '두 요청을 비교해요.', comparison: [{ label: '모호한 요청', content: '장사 잘되게 해줘.' }, { label: '구체적인 요청', content: '내 업종과 고객을 먼저 물어보고, 이번 주 실행할 개선안 3개를 쉬운 말로 제안해줘.' }] },
      { id: 'd03-context', kind: 'ACTION', view: 'WORKBENCH', title: '내 사업의 고민 하나를 정해요', description: '내 업종과 주요 고객, 지금 사업에서 해결하고 싶은 문제를 한 줄씩 적어요.', action: '민감한 정보를 빼고 세 가지를 준비해요.', supporting: '매출, 고객 이름, 계약 내용처럼 외부에 보여 주기 어려운 정보는 쓰지 마세요.' },
      { id: 'd03-consulting', kind: 'ACTION', view: 'PROMPT', title: '내 사업에 대한 5분 컨설팅을 요청해요', description: '내 고민을 알려 주고 이번 주에 해 볼 방법을 받아 봐요.', action: '요청문을 복사한 뒤 AI의 질문에 답해요.', prompt: '내 사업에 대해 5분 컨설팅을 해줘. 내 업종은 [업종]이고 주요 고객은 [주요 고객]이야. [지금 고민]을 해결하고 싶어. 모르는 사실·숫자·날짜는 추측하지 말고 한 번에 하나씩 물어봐. 이번 주에 해 볼 실행안 3개와 각각의 첫 행동을 쉬운 말로 알려줘. 외부 게시·발송·파일 저장은 하지 마.' },
      { id: 'd03-choice', kind: 'ACTION', view: 'WORKBENCH', title: '실행안 하나를 골라요', description: '내가 알려 준 사실과 맞고 이번 주에 해 볼 수 있는 제안을 찾아보세요.', action: '실행안 하나와 고칠 곳 한 군데를 골라요.', supporting: '빠진 정보가 있거나 읽기 어렵다면 그 부분을 고쳐요. 모르는 내용은 “확인 필요”로 남겨요.' },
      { id: 'd03-first-action', kind: 'ACTION', view: 'PROMPT', title: '고칠 곳 한 군데만 다시 요청해요', description: '고른 실행안의 첫 행동을 오늘 15분 안에 시작할 수 있게 다듬어요.', action: '요청문을 복사해 한 번 수정한 뒤 결과를 확인해요.', prompt: '[내가 고른 실행안]의 첫 행동을 15분 안에 할 수 있게 [고칠 곳]만 고쳐줘. 내가 준 사실과 조건은 유지하고, 바꾼 문장과 바꾼 이유만 먼저 보여줘. 원래 결과와 다른 사실을 새로 넣지 말고, 확인하지 못한 내용은 “확인 필요”로 남겨. 외부 게시·발송·파일 저장은 하지 마.' },
      { id: 'd03-check', kind: 'ACTION', view: 'FOCUS', title: '고친 실행안 하나를 남겨요', description: '수정 전후를 비교해서 내가 고쳐 달라고 한 부분이 반영됐는지 확인해요. 다음에 비슷한 일을 맡길 때도 이 결과물을 참고할 수 있어요.', action: '결과물의 위치나 지금 대화의 제목을 기억해 둬요.' },
      retro(3, 'AI와 대화하는 방법'),
    ],
  },
  {
    day: 4, week: 1, theme: 'AI 처음 시작하기', title: 'AI에 Google Drive 연결하기', outcome: 'Drive 파일 5줄 요약과 확인할 일 표', status: 'ready', appTrack: 'both', time: '30분', experience: 'one-action',
    pages: [
      start(4, 'AI에 Google Drive 연결하기', '컴퓨터에서 파일을 요약할 때 필요한 Drive 연결부터 확인해요. 브라우저 확장은 필요할 때만 살펴봐요.', '파일 요약과 확인할 일 표', ['민감한 탭 닫기', 'Drive 연결 확인하기', '원문과 비교하기', '필요할 때만 브라우저 확장 살펴보기']),
      { id: 'd04-tabs', kind: 'ACTION', view: 'COMPARISON', title: '민감한 탭을 먼저 닫아요', description: 'Drive를 연결하기 전에 연습과 관계없는 탭부터 정리해요.', action: '필요한 탭만 남겨요.', comparison: [{ label: '닫을 탭', content: '금융, 병원, 정부, 고객 정보' }, { label: '남길 탭', content: '연습에 쓸 내 파일과 공식 안내' }] },
      { id: 'd04-drive', kind: 'ACTION', view: 'WORKBENCH', title: '컴퓨터에서 Google Drive 연결을 확인해요', description: '이번 실습에서는 Google Drive에 있는 파일을 요약해요. 먼저 Drive 연결을 확인하세요. 컴퓨터에서 요청하는 권한을 한 줄씩 읽고 내 계정이 맞는지 확인하세요. 휴대폰에서는 안내만 읽어요.', action: '연결 완료 화면까지 들어가요.', supporting: 'Drive 연결과 브라우저 확장은 서로 다른 기능이에요. 어떤 권한을 주는지 잘 모르겠다면 연결하기 전에 내용을 확인하세요.' },
      { id: 'd04-file', kind: 'ACTION', view: 'FOCUS', title: '요약할 연습 파일을 골라요', description: '민감한 정보가 없는 내 파일 하나만 사용하세요.', action: '파일 내용과 공유 범위를 확인해요.' },
      { id: 'd04-summary', kind: 'ACTION', view: 'PROMPT', title: 'Drive 파일 요약을 요청해요', description: '확인하기 어려운 내용은 \'확인 필요\'로 표시하도록 요청해요.', action: '내 파일 링크로 바꿔 넣어요.', prompt: '이 구글 드라이브 파일을 읽고 핵심 내용을 5줄로 요약해줘: [구글 드라이브 링크]. 결정 사항과 내가 해야 할 일은 담당자, 기한, 우선순위가 보이는 표로 정리하고, 파일에 없는 내용은 확인 필요라고 표시해줘.' },
      { id: 'd04-verify', kind: 'ACTION', view: 'PROMPT', title: 'AI의 표를 원문과 비교해요', description: '원문에서 근거를 찾지 못하면 지우지 말고 \'확인 필요\'로 표시해요.', action: '원문과 대조하는 요청문을 복사해요.', prompt: '방금 표의 각 행 끝에 원문 근거가 있는 문장 또는 항목을 짧게 붙여줘. 근거를 찾지 못하면 삭제하지 말고 확인 필요로 바꿔줘.' },
      { id: 'd04-disconnect', kind: 'ACTION', view: 'FOCUS', title: '연결을 유지할지 정해요', description: '필요할 때만 연결을 켜 두는 편이 안전해요.', action: '계속 쓸 연결만 남겨요.' },
      { id: 'd04-browser-codex', kind: 'ACTION', view: 'SPOTLIGHT', track: 'codex', title: 'ChatGPT 브라우저 확장도 찾아봐요', description: 'Drive 연결과는 다른 기능이에요. 필요할 때만 공식 안내와 Chrome 웹 스토어를 보고 게시자가 OpenAI인지 확인하세요.', action: '필요하면 권한을 읽고 연결한 뒤 연습 파일 탭에서 작동하는지 확인해요.', image: { src: '/assets/tutorials/week1/d04-chatgpt-chrome-official.png', alt: 'OpenAI가 게시한 ChatGPT Chrome 확장 공식 화면' }, officialLinks: chatgptChromeLinks },
      { id: 'd04-browser-claude', kind: 'ACTION', view: 'SPOTLIGHT', track: 'claude', title: 'Claude in Chrome도 찾아봐요', description: 'Drive 연결과는 다른 기능이에요. 필요할 때만 공식 안내와 Chrome 웹 스토어를 보고 게시자가 Anthropic인지 확인하세요.', action: '필요하면 권한을 읽고 연결한 뒤 연습 파일 탭에서 작동하는지 확인해요.', image: { src: '/assets/tutorials/week1/d04-claude-chrome-official.png', alt: 'Anthropic이 게시한 Claude Chrome 확장 공식 화면' }, officialLinks: claudeChromeLinks },
      retro(4, 'AI에 Google Drive 연결하기'),
    ],
  },
  {
    day: 5, week: 1, theme: 'AI 처음 시작하기', title: '반복·예약 작업 설정하기', outcome: '월요일 뉴스 요약 예약 초안과 시험 기준', status: 'ready', appTrack: 'both', time: '25분', experience: 'one-action',
    pages: [
      start(5, '반복·예약 작업 설정하기', '예약 기능을 확인하고 한 번 시험해 봐요. 결과를 보고 내가 승인해야 예약을 만들어요. 예약 기능이 없으면 직접 실행하는 방법을 써요.', '예약 초안 또는 수동 실행 요청문과 시험 기준', ['예약할 수 있는지 확인하기', '받을 조건 정하기', '시험해 보기', '승인한 경우에만 예약 만들기', '목록과 중지 버튼 위치 확인하기']),
      { id: 'd05-route', kind: 'CHOICE', view: 'WORKBENCH', title: '예약할지 직접 실행할지 골라요', description: '예약 기능이 없거나 예약을 만들고 싶지 않으면 수동 실행을 골라요. 이 화면에서 고르는 것만으로 실제 예약이 생기지는 않아요.', action: '예약 작업과 수동 실행 중 하나를 골라요.', supporting: '선택한 방법에 맞는 안내가 이어져요. 나중에 수업을 다시 열어 다른 방법을 골라도 이미 앱에서 만들었던 예약은 취소되지 않아요.', controls: [{ id: 'd05-run-mode', type: 'radio', label: '실행 방법', required: true, persist: 'local', options: [{ value: 'scheduled', label: '예약 작업', description: '현재 앱의 기능을 확인하고 직접 승인해 예약해요.' }, { value: 'manual', label: '수동 실행', description: '오늘 한 번 실행한 뒤 다음에 직접 할 시간을 정해요.' }] }] },
      { id: 'd05-open-codex', kind: 'ACTION', view: 'SPOTLIGHT', track: 'codex', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: 'Codex 예약 작업 화면을 열어 봐요', description: '왼쪽 메뉴의 Scheduled에서 예약 작업을 열어요. 로그인과 사용 가능한 플랜을 먼저 확인하세요.', action: 'Scheduled에서 Automations 화면을 열어요.', image: { src: '/assets/tutorials/week1/d05-codex-automations-official.png', alt: 'Codex Automations 공식 화면' }, officialLinks: codexAutomationLinks },
      { id: 'd05-open-claude', kind: 'ACTION', view: 'SPOTLIGHT', track: 'claude', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: 'Claude 예약 작업 화면을 열어 봐요', description: 'Scheduled를 열고 New task를 골라요. Cowork 예약 작업을 쓸 수 있는 로그인·플랜·관리자 조건도 먼저 확인하세요.', action: 'Scheduled에서 New task 화면을 열어요.', image: { src: '/assets/tutorials/week1/d05-claude-schedule-official.png', alt: 'Claude 예약 작업 공식 화면' }, officialLinks: claudeScheduleLinks },
      { id: 'd05-capability', kind: 'ACTION', view: 'PROMPT', title: '예약 기능을 먼저 확인해요', description: '지금 쓰는 앱에 예약 기능이 있는지, 로그인·플랜·관리자 제한은 무엇인지 확인해요. 예약을 쓸 수 없으면 직접 실행할 요청문과 내가 정한 학습 일정을 써요.', action: '요청문을 복사해 어떤 방법으로 실행할 수 있는지 확인해요.', prompt: '지금 선택한 앱에서 예약 작업을 만들 수 있는지 먼저 확인해줘. 가능한 기능과 로그인·플랜·관리자 제한을 짧게 알려줘. 예약이 지원되지 않으면 오늘 한 번만 실행할 뉴스 요약 요청문과 내가 직접 정할 [요일] [시간] 학습 일정 안내를 보여줘. 예약이 만들어진 것처럼 말하지 말고, 저장·발송·계정 변경은 하지 마.' },
      { id: 'd05-conditions', kind: 'ACTION', view: 'PROMPT', title: '내 뉴스 요약 조건을 정해요', description: '모르는 값은 비워 두세요. AI가 대신 추측하지 않도록 요청해요.', action: '요청문을 복사한 뒤 네 가지 질문에 답해요.', prompt: '오늘 한 번 실행할 뉴스 요약의 관심 주제, 제외 키워드, 선호 출처, 받을 분량을 한 번에 한 질문씩 물어봐줘. 내가 답하지 않은 값은 추측하지 마.' },
      { id: 'd05-create', kind: 'ACTION', view: 'PROMPT', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: '뉴스 요약 예약 초안을 만들어요', description: '내가 승인하기 전까지 실제 예약을 만들지 말라고 해요.', action: '관심 주제를 내 관심사로 바꿔 넣어요.', prompt: '매주 월요일 오전 9시에 [관심 주제]의 지난 7일 소식을 요약하는 예약 작업 설정 초안만 보여줘. 공식 기관과 신뢰도 높은 언론을 우선하고 중복과 홍보성 글은 빼줘. 내가 승인하기 전에는 생성하지 마.' },
      { id: 'd05-test', kind: 'ACTION', view: 'COMPARISON', title: '지금 한 번만 시험해 봐요', description: 'AI에게 “예약은 만들지 말고 방금 정한 조건으로 지금 한 번만 뉴스를 요약해줘”라고 요청하세요.', action: '출처와 중복 여부를 확인해요.', comparison: [{ label: '확인할 것', content: '출처 링크, 중복 여부, 내가 정한 조건과 맞는지' }, { label: '바꿀 수 있는 것', content: '관심 주제, 출처, 받을 분량' }] },
      { id: 'd05-change', kind: 'ACTION', view: 'PROMPT', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: '예약 초안에서 한 가지를 바꿔 봐요', description: '다른 일정과 형식은 그대로 두고 한 가지만 바꿔요.', action: '바꿀 항목을 넣어요.', prompt: '예약 초안에서 [바꿀 항목]만 [새 값]으로 바꾸고 변경 전과 후를 표로 보여줘. 나머지 설정은 그대로 두고 실제 예약 생성이나 변경은 하지 마.' },
      { id: 'd05-approve', kind: 'ACTION', view: 'FOCUS', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: '승인한 설정만 실제로 만들어요', description: '초안과 시험 기준을 읽어 보고 괜찮을 때만 예약 작업을 만들어요.', action: 'AI 앱에서 예약하기 전 최종 내용을 확인하고 직접 승인해요.', supporting: '승인하지 않으면 예약을 만들지 않아요. 결제·발송·예약 변경은 이번 수업에서 하지 않아요.' },
      { id: 'd05-saved', kind: 'ACTION', view: 'FOCUS', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: '예약 목록에서 저장을 확인해요', description: '이름, 상태, 다음 실행 시각, 받을 조건이 내가 승인한 내용과 같은지 확인해요.', action: 'Scheduled 또는 Automations 목록에서 만든 작업을 찾아요.', supporting: '목록에 없거나 조건이 다르면 완료로 표시하지 말고 도움을 요청하세요.' },
      { id: 'd05-stop', kind: 'ACTION', view: 'FOCUS', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'scheduled' }, title: '수정과 중지 위치를 확인해요', description: '문제가 생겼을 때 예약 목록에서 어떻게 수정하거나 일시 중지하는지 먼저 확인해요.', action: '중지 버튼의 위치만 확인하고 아직 누르지 마세요.', supporting: '원하지 않는 실행이 생기면 먼저 일시 중지하세요. 결과와 조건을 확인한 뒤 다시 시작해요.' },
      { id: 'd05-manual-finish', kind: 'ACTION', view: 'FOCUS', visibleWhen: { choiceKey: 'd05-run-mode', equals: 'manual' }, title: '다음 수동 실행을 정해요', description: '오늘 결과와 다음에도 쓸 요청문을 확인하고 직접 실행할 요일과 시간을 정해요. 예약 목록이나 중지 버튼은 필요 없어요.', action: '다음에 직접 실행할 시간을 내 달력이나 메모에 적어요.', supporting: '직접 실행하는 동안 자동화가 만들어진 것은 아니에요. 다음 실행 때 같은 요청문과 확인 기준을 다시 사용하세요.' },
      retro(5, '반복·예약 작업 설정하기'),
    ],
  },
];

const allowedViews = {
  START: ['FOCUS'],
  CHOICE: ['WORKBENCH'],
  ACTION: ['FOCUS', 'WORKBENCH', 'SPOTLIGHT', 'PROMPT', 'COMPARISON'],
  RETRO: ['WORKBOOK'],
} as const;

const expectedVisibleCounts: Record<number, Record<'claude' | 'codex', number>> = {
  1: { claude: 9, codex: 9 }, 2: { claude: 8, codex: 8 }, 3: { claude: 8, codex: 8 },
  4: { claude: 9, codex: 9 }, 5: { claude: 13, codex: 13 },
};

for (const day of week1Days) {
  const ids = new Set<string>();
  for (const page of day.pages) {
    if (ids.has(page.id)) throw new Error(`Duplicate one-action page id: ${page.id}`);
    ids.add(page.id);
    if (!allowedViews[page.kind].includes(page.view as never)) throw new Error(`Invalid ${page.kind}/${page.view}: ${page.id}`);
    if (!page.title || !page.description || !page.action) throw new Error(`Missing page copy: ${page.id}`);
    if ((page.kind === 'START' && (!page.subtitle || !page.outcome || !page.flow?.length)) ||
      ((page.view === 'PROMPT' || page.view === 'WORKBOOK') && !page.prompt) ||
      (page.view === 'SPOTLIGHT' && !page.image) ||
      (page.view === 'COMPARISON' && page.comparison?.length !== 2) ||
      (page.view === 'WORKBENCH' && !page.supporting && !page.choices)) {
      throw new Error(`Missing required one-action content: ${page.id}`);
    }
  }
  for (const track of ['claude', 'codex'] as const) {
    const count = day.pages
      .filter((page) => !page.track || page.track === track)
      .filter((page) => !page.platform || page.platform === 'macos').length;
    if (count !== expectedVisibleCounts[day.day][track]) throw new Error(`Unexpected ${day.day}일차 ${track} page count: ${count}`);
  }
}
