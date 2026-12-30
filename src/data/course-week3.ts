import type { AppChoice, OneActionPage, OneActionTutorialDay, TutorialDay, TutorialStep } from './course';

const stuck = {
  different: '화면 이름이 조금 다를 수 있어요. 지금 단계에 나온 제목이나 버튼 이름을 다시 찾아보세요.',
  missing: '버튼이 안 보이면 창을 넓혀 화면 위쪽, 특히 오른쪽 위를 살펴보세요.',
  skip: true,
};

const prompt = (action: string, detail: string, copyText: string, success: string, kind: TutorialStep['kind'] = 'PROMPT', image?: TutorialStep['image'], images?: TutorialStep['images']): TutorialStep => ({
  action, detail, copyText, success, kind, image, images, stuck,
});

const action = (action: string, detail: string, success: string, kind: TutorialStep['kind'] = 'WORKBENCH', image?: TutorialStep['image'], images?: TutorialStep['images']): TutorialStep => ({
  action, detail, success, kind, image, images, stuck,
});

const retro = (day: number, title: string): TutorialStep => prompt(
  '오늘의 회고',
  '회고는 직접 경험한 일로 답하세요. AI는 답을 정리하는 일만 도와줘요.',
  `오늘 ${day}일차 수업 회고를 진행해줘. 아래 세 가지를 한 번에 하나씩 질문해.\n\n1. 새롭게 할 수 있게 된 것\n2. 막혔던 부분. 해결했다면 어떻게 했는지, 해결하지 못했다면 다음에 어떻게 시도할지\n3. 남아있는 궁금증 또는 새롭게 시도해보고 싶은 것\n\n내 답이 끝나면 Asia/Seoul 기준 현재 날짜를 YYYY-MM-DD로 확인하고, 현재 작업 폴더의 ai-study/daily_retro.md에 아래 형식으로 저장해. 폴더나 파일이 없으면 만들어.\n\n<!-- ai-study-day:${day} -->\n## YYYY-MM-DD · ${day}일차 수업 · ${title}\n\n### 새롭게 할 수 있게 된 것\n- ...\n\n### 막혔던 부분\n- 막힌 내용: ...\n- 해결했거나 다음에 시도할 방법: ...\n\n### 남아있는 궁금증 / 새롭게 시도해보고 싶은 것\n- ...\n\n같은 <!-- ai-study-day:${day} --> 구역이 이미 있으면 새 구역을 추가하지 말고 그 구역 전체와 수업일자를 최신 답변으로 바꿔. 다른 일차 구역은 그대로 둬. 답하지 않은 내용은 추측하지 말고 ‘미작성’으로 적어. 저장 후 파일을 다시 읽고 ${day}일차 구역이 하나만 있는지 확인한 다음 저장 경로를 알려줘.`,
  `ai-study/daily_retro.md에 ${day}일차 구역이 하나만 있고 내 답만 저장됐는지 확인해요.`,
  'RETRO',
);

const legacyWeek3Days: TutorialDay[] = [
  {
    day: 11, week: 3, theme: '반복하는 업무 자동화하기', title: '내 방식대로 일하는 AI 만들기',
    outcome: '내가 반복해서 쓰는 업무 규칙을 10개 이하로 골라 Codex의 AGENTS.md나 Claude Cowork의 프로젝트 지침에 반영해요.',
    status: 'ready', appTrack: 'unified', time: '24분',
    challenge: '', tomorrow: '내일은 회의 녹음 파일을 글로 바꿔요.',
    steps: [
      prompt('내 업무 규칙이 어디에 있는지 찾기', 'Codex는 현재 작업 폴더의 AGENTS.md를 써요. Claude Cowork는 현재 프로젝트의 Project instructions를 써요. 지금은 기존 내용만 확인하세요.', '지금 쓰는 앱이 Codex인지 Claude Cowork인지 확인해줘. Codex면 현재 작업 폴더의 AGENTS.md 위치를, Claude Cowork면 현재 프로젝트의 Project instructions 위치를 알려줘. 기존 내용은 바꾸지 말고 다른 폴더·프로젝트의 규칙은 건드리지 마.', '현재 앱에서 어떤 위치의 규칙이 적용되는지 확인해요.', 'SPOTLIGHT', { src: '/assets/tutorials/week3/screenshots/d11-agents-md-official.png', alt: 'OpenAI 공식 AGENTS.md 안내 문서 화면' }),
      prompt('반복되는 내 업무 방식 찾기', '작업 기록에서 같은 방식이 두 번 이상 확인된 항목만 후보로 삼으세요. 한 번의 요청이나 AI의 추측은 빼요.', '이 앱에서 실제로 읽을 수 있는 작업 기록·회고 파일·결과물 목록을 먼저 보여줘. 저장된 회고 파일과 결과물만 사용해 반복해서 확인된 내 선호·작업 방식·자주 생긴 실수를 표로 정리하고 각 항목에 근거 날짜나 파일을 붙여줘. 한 번만 나온 요청과 네 추측은 ‘규칙 후보 아님’으로 표시해줘.', '규칙 후보마다 근거가 적힌 표가 나왔는지 보세요.'),
      prompt('업무 규칙 초안 만들기', '앞으로도 지킬 약속만 짧고 분명하게 행동 규칙으로 써요. 아직 파일에는 저장하지 마세요.', '실제로 접근 가능한 기록과 저장된 회고 파일만 사용해 반복해서 확인된 선호와 작업 방식으로 규칙 파일 초안을 만들어줘. 일회성 요청이나 추측은 넣지 말고 10개 이하로 정리해. 삭제·결제·외부 공개·메시지 발송·계정 권한 변경 직전에만 확인하도록 써줘. 아직 파일에는 저장하지 마.', '규칙 초안이 10개 이하인지 확인해요.'),
      prompt('남길 규칙 고르기', '뜻이 모호하거나 같은 내용이 겹치는 문장은 정리하세요. 꼭 필요한 규칙만 남겨야 나중에도 관리하기 쉬워요.', '방금 만든 규칙을 ① 반드시 유지 ② 있으면 도움 ③ 삭제 추천으로 나눠줘. ‘잘해줘’처럼 모호한 문장은 실제 행동으로 바꾸고 서로 겹치는 규칙은 합쳐서 최종 10개 이하로 다시 보여줘.', '어떤 규칙을 남길지 직접 고르세요.', 'WORKBENCH'),
      prompt('쓰는 앱에 업무 규칙 반영하기', '내가 고르고 승인한 규칙만 선택한 앱의 규칙 위치에 넣으세요. 기존 내용은 지우지 마세요.', '내가 선택한 규칙만 반영해줘. Codex면 현재 작업 폴더의 AGENTS.md에, Claude Cowork면 현재 프로젝트의 Project instructions에 반영할 최종 문안을 보여줘. 기존 내용을 보존하고 겹치는 내용만 정리해. 내가 승인하기 전에는 파일이나 프로젝트 설정을 바꾸지 마. 반영 뒤에는 새 작업에서 확인하는 방법을 쉬운 말로 알려줘.', '어디에 무엇이 바뀌었는지 확인하세요.'),
      prompt('새 대화에서 규칙 확인하기', '새 대화에서 안전한 요청을 하나만 해 보세요. 실제 파일은 이동하거나 삭제하지 마세요.', '이 폴더의 파일을 보기 좋게 정리해줘. 실제로 이동하거나 삭제하기 전에는 어떤 파일을 어떻게 바꿀지 계획만 먼저 보여줘.', 'AI가 파일을 바꾸기 전에 계획부터 보여 주는지 확인하세요.'),
      retro(11, '내 방식대로 일하는 AI 만들기'),
    ],
  },
  {
    day: 12, week: 3, theme: '반복하는 업무 자동화하기', title: '회의록 만들기 1. 녹음을 글로 바꾸기',
    outcome: '클로바노트에서 음성 기록 파일 1개를 확인해 다음 수업에 쓸 수 있게 준비해요.',
    status: 'ready', appTrack: 'unified', time: '24분',
    challenge: '', tomorrow: '내일은 음성 기록을 회의록으로 정리하는 스킬을 만들어요.',
    steps: [
      action('내 회의 녹음 파일 준비하기', '클로바노트에 올려도 되는 내 회의 녹음 파일 하나를 고르세요. 실명·회사명·전화번호·고객정보가 없는지 확인하세요.', '회의 녹음 파일의 위치를 확인해요.'),
      action('클로바노트 열고 새 노트 만들기', '클로바노트에 로그인해 ‘새 노트’를 찾아 열어 보세요. 이제 음성 파일을 올릴 수 있어요.', '새 노트 화면이 열렸는지 확인해요.', 'SPOTLIGHT', { src: '/assets/tutorials/week3/screenshots/d12-clovanote-login-live.png', alt: '클로바노트 공식 시작 화면과 로그인 버튼' }),
      action('회의 녹음 파일 올리기', '제목과 인식 언어를 정한 뒤 준비한 파일을 올려요. 한국어와 영어가 섞였다면 ‘한국어+영어’를 고르세요.', '회의 녹음 파일의 변환이 시작됐는지 확인해요.', 'SPOTLIGHT'),
      action('변환된 글 확인하기', '글로 바뀐 문장 하나를 눌러 원래 음성을 들어 보세요. 내용이 크게 달라졌는지부터 확인해요.', '음성 기록의 문장 하나를 원래 음성과 비교해요.', 'SPOTLIGHT', { src: '/assets/tutorials/week3/screenshots/d12-clovanote-transcript-official.png', alt: '클로바노트 공식 앱의 음성 기록과 화자 표시 화면' }),
      action('말한 사람을 역할로 표시하기', '화자(말한 사람) 이름 하나를 ‘진행자’나 ‘기록 담당자’처럼 회의에서 맡은 역할로 바꿔 보세요.', '말한 사람의 역할이 대화 옆에 보이는지 확인해요.', 'SPOTLIGHT'),
      action('잘못 받아 적은 내용 고치기', '결정된 일과 담당자, 마감일이 있는 부분부터 원래 음성과 비교하세요. 숫자나 단어 한 곳만 고쳐도 돼요.', '잘못 받아 적은 중요한 내용 한 곳을 고쳐요.'),
      action('음성 기록 파일 내려받기', '‘다운로드’ 메뉴에서 텍스트 문서(.txt)를 고르세요. 시간 기록과 참석자 정보도 함께 넣어요.', '음성 기록 파일이 내려받아졌는지 확인해요.', 'SPOTLIGHT', { src: '/assets/tutorials/week3/screenshots/d12-clovanote-download-official.png', alt: '클로바노트 공식 앱의 텍스트 문서 다운로드와 시간 기록·참석자 정보 선택 화면' }),
      action('내려받은 음성 기록 확인하기', '다운로드 폴더에서 파일을 열어 회의 제목, 말한 사람의 역할, 본문, 시간 정보가 있는지만 확인하세요.', '다음 수업에 쓸 음성 기록 파일의 위치를 확인해요.'),
      retro(12, '회의록 만들기 1. 녹음을 글로 바꾸기'),
    ],
  },
  {
    day: 13, week: 3, theme: '반복하는 업무 자동화하기', title: '회의록 만들기 2. 음성 기록을 회의록으로 정리하기',
    outcome: '내 회의 녹취록(음성 기록) 하나를 준비하세요. 회의록 스킬이 원본을 보존하고 확인할 내용을 표시하는지 시험해요.',
    status: 'ready', appTrack: 'unified', time: '24분',
    challenge: '', tomorrow: '내일은 반복하는 업무 하나를 AI 도우미에게 맡기는 방법을 배워요.',
    steps: [
      prompt('회의록 스킬 만들기', '음성 원본은 그대로 두세요. 회의록 형식과 추측하지 않는 규칙을 먼저 스킬로 만들어요.', '현재 작업 폴더에 clovanote-meeting-minutes 스킬 초안을 만들어줘. SKILL.md와 templates/meeting-minutes.md를 만들고, 음성 기록 원본은 수정하지 마. 회의 제목·일시·참석자·결정 사항·담당자·기한·논의 내용·확인 필요 항목 형식으로 정리해. 원본에 없는 내용은 추측하지 말고 [확인 필요]로 표시해. 파일을 만들기 전에는 바꿀 파일과 계획을 먼저 보여줘.', '스킬 파일을 만드는 계획과 회의록 양식이 보이는지 확인해요.'),
      prompt('만들어진 스킬 살펴보기', '스킬이 어떤 파일을 만드는지, 어느 내용을 추측하면 안 되는지 쉬운 말로 설명을 받아 보세요.', '방금 만든 clovanote-meeting-minutes 스킬을 쉬운 말로 설명해줘. 입력으로 필요한 파일, 회의록에 나오는 항목, [확인 필요]로 남기는 경우, 원본을 보존하는 이유를 표로 보여줘. 아직 파일은 바꾸지 마.', '스킬이 어떤 일을 하는지 내 말로 설명해 보세요.'),
      prompt('음성 기록으로 회의록 만들기', '개인정보를 가린 내 녹취록을 첨부해 스킬을 시험하세요. 결과는 원본과 다른 새 파일로 만들어요.', '첨부한 음성 기록 파일을 clovanote-meeting-minutes 스킬로 처리해줘. 원본은 수정하지 말고 ai-study/outputs/회의록-[원본파일이름].md 초안을 만들어줘. 원본에 없는 사람·날짜·결정은 추측하지 말고 [확인 필요]로 표시해.', '원본과 별개로 회의록 초안이 나왔는지 확인해요.'),
      prompt('원본과 회의록 비교하기', '회의록의 결정 사항, 담당자, 기한을 원본과 하나씩 비교해 직접 확인하세요.', '음성 기록 원본과 방금 만든 회의록을 비교해줘. 결정 사항·담당자·기한·숫자마다 원본 근거가 있는지 표로 보여줘. 근거가 없거나 애매한 내용은 [확인 필요]로 바꾸고, 원본을 고치지는 마.', '원본 근거를 비교한 표가 나왔는지 확인해요.'),
      prompt('오류를 만든 규칙만 고치기', '결과 전체를 다시 쓰지 마세요. 오류가 생긴 원인을 찾아 해당 스킬 규칙만 고쳐요.', '비교에서 찾은 오류를 만든 스킬 규칙만 찾아 수정안을 보여줘. 어떤 규칙을 왜 바꾸는지 전후 문장을 나란히 보여주고, 내가 승인하기 전에는 파일에 반영하지 마.', '어떤 규칙을 왜 고쳐야 하는지 확인해요.'),
      prompt('같은 파일로 다시 확인하기', '내가 승인한 규칙만 반영한 뒤 같은 파일로 한 번 더 시험하세요. 첫 결과보다 나아졌는지 확인해요.', '내가 승인한 규칙만 스킬에 반영하고, 같은 음성 기록 파일로 회의록을 다시 만들어줘. 첫 결과와 달라진 점, 아직 [확인 필요]인 항목, 원본이 그대로인지 확인 결과를 보여줘.', '두 번째 결과와 더 확인할 항목이 나왔는지 보세요.'),
      prompt('선택 실습. 다른 녹취록으로 시험하기', '개인정보 없는 다른 녹취록이 있으면 같은 오류가 생기는지 확인하세요. 없으면 회고로 넘어가세요.', '개인정보가 없는 다른 짧은 음성 기록 파일을 clovanote-meeting-minutes 스킬로 처리해줘. 원본은 수정하지 말고 별도 회의록 초안을 만들어. 결정 사항·담당자·기한은 원본 근거가 있을 때만 쓰고, 근거가 없으면 [확인 필요]로 남겨. 첫 자료와 비교해 새로 생긴 오류나 여전히 남은 오류만 보여줘.', '다른 자료의 결과와 아직 확인할 항목이 보이는지 살펴봐요.'),
      retro(13, '회의록 만들기 2. 음성 기록을 회의록으로 정리하기'),
    ],
  },
  {
    day: 14, week: 3, theme: '반복하는 업무 자동화하기', title: '업무 자동화 1. AI에게 맡길 일 찾기',
    outcome: 'BUILD 방법의 5가지 항목으로 AI 도우미 스킬 초안을 만들고 정상적으로 처리할 수 있는 사례로 시험해요.',
    status: 'ready', appTrack: 'unified', time: '24분',
    challenge: '', tomorrow: '내일은 어디까지 자동으로 처리할지, 마지막에 무엇을 확인할지 정해요.',
    steps: [
      prompt('자동화할 일 하나 고르기', '다시 되돌리기 어려운 일은 후보에서 빼세요. 반복해서 하는지, 순서를 설명할 수 있는지, 자료가 있는지, 사람이 결과를 확인할 수 있는지 보고 하나를 고르세요.', '지난 7일 동안 오래 걸린 일, 지루하게 반복한 일, 여러 번 같은 설명을 한 일, 다음 7일에도 다시 할 일을 한 번에 하나씩 물어봐. 내 답에서 안전한 후보 3개를 뽑고 반복성·순서 설명 가능·필요한 자료 존재·사람 확인 가능 기준으로 비교해. 삭제·결제·외부 발송·가격 변경·환불·예약 변경은 후보에서 빼. 내가 하나를 고를 때까지 다음 설계는 시작하지 마.', '후보 3개 중 하나를 직접 고르세요.', 'WORKBENCH'),
      prompt('이름과 역할(BUILD의 B)', '이름과 짧은 설명을 정해요. 스킬 하나에는 일 한 가지만 맡기세요.', '내가 고른 업무로 이름과 역할(BUILD의 B, 기본 설정)을 작성해줘. 스킬 이름, 한 줄 설명, 하지 않을 일을 쉬운 말로 보여줘. 아직 파일을 만들거나 외부 도구를 연결하지 마.', '이름과 한 가지 목적이 정해졌는지 확인해요.'),
      prompt('언제 쓰는지(BUILD의 U, 사용 사례 정의)', '누가 언제 쓸지, 어떤 결과가 나오면 좋을지 정하세요.', 'BUILD의 U — Use Case Definition(사용 사례 정의)을 작성해줘. 사용자, 시작할 때 필요한 자료, 좋은 결과의 기준, 한 번에 처리할 범위를 정리해. 모르는 사실은 추측하지 말고 질문해.', '어떤 결과가 좋은 결과인지 기준을 확인해요.'),
      prompt('처리 순서(BUILD의 I, 지침과 행동)', '처리하는 순서와 결과가 나올 형식, 해서는 안 될 행동을 구체적으로 정하세요.', 'BUILD의 I — Instructions & Behavior(지침과 행동)을 작성해줘. 처리 순서, 사용할 자료, 결과 형식, 꼭 멈추고 물어볼 경우, 금지 행동을 번호로 정리해. 원본 수정과 외부 발송은 금지해.', 'AI가 할 일과 멈춰야 할 일이 구분됐는지 확인해요.'),
      prompt('참고 자료(BUILD의 L, 참고 자료와 예시)', '실제 참고 자료와 좋은 예시 3~5개만 쓰세요. 없는 자료는 지어내지 마세요.', 'BUILD의 L — Learning & Examples(참고 자료와 예시)를 작성해줘. 실제로 준비할 참고 자료와 좋은 대화 예시 3~5개를 목록으로 보여줘. 개인정보와 비공개 자료는 넣지 말고, 아직 없는 자료는 ‘준비 필요’로 표시해.', '어떤 자료와 예시를 준비할지 확인해요.'),
      prompt('시험 방법(BUILD의 D, 배포와 시험)', '기본 기능, 예외 상황, 설명의 명확성, 일관성, 업무 범위를 기준으로 시험 방법을 정하세요.', 'BUILD의 D — Deploy & Test(배포와 시험)를 작성해줘. Basic(기본 기능), Edge(예외), Clarity(명확성), Consistency(일관성), Boundaries(범위) 다섯 시험을 각각 한 줄씩 만들고, 통과 기준도 적어줘. 외부 계정 연결이나 자동 실행은 넣지 마.', '다섯 시험 기준이 모두 있는지 확인해요.'),
      prompt('스킬 초안 만들고 기본 상황 시험하기', '내가 승인한 BUILD 내용만으로 스킬 초안을 만들고 개인정보를 지운 정상 사례 1개로 시험하세요.', '내가 승인한 BUILD를 바탕으로 현재 앱에서 재사용 가능한 스킬 초안을 만들어 먼저 보여줘. 내가 승인하면 개인정보를 지운 정상 사례 1개로만 시험하고 입력·결과·통과 여부를 보여줘. 아직 외부 계정을 연결하거나 원본을 수정하거나 외부로 보내지 마.', '스킬 초안과 정상 사례 시험 결과가 나왔는지 확인해요.'),
      retro(14, '업무 자동화 1. AI에게 맡길 일 찾기'),
    ],
  },
  {
    day: 15, week: 3, theme: '반복하는 업무 자동화하기', title: '업무 자동화 2. 실행 시간과 사람의 확인 정하기',
    outcome: '실행 시간을 정하고 사람이 마지막에 확인하도록 만든 반자동화 1개를 시험해요.',
    status: 'ready', appTrack: 'unified', time: '30분',
    challenge: '', tomorrow: '내일은 다음 주 수업으로 이어가요.',
    steps: [
      prompt('예약할 업무 하나 고르기', '어제 만든 AI 도우미 중 요약·분류·초안 준비만 하는 일을 고르세요. 저장이나 발송은 예약에 넣지 마세요.', '어제 만든 AI 도우미 중 예약해도 안전한 업무 하나를 골라줘. 자동으로 할 수 있는 범위는 새 자료 찾기, 요약, 분류, 초안 준비까지만이야. 저장·수정·발송·가격·환불·예약 변경은 내 승인 뒤에만 가능하게 해.', '자동으로 처리할 수 있는 업무 하나가 정해졌는지 확인해요.', 'WORKBENCH'),
      prompt('예약할 시간 정하기', '정해진 시간에 실행할지, 정해진 시간마다 새 자료가 있을 때만 실행할지 고르세요.', '내 업무에 맞게 시작 조건을 둘 중 하나로 정하도록 도와줘. ① 정해진 시간에 실행 ② 정해진 시간마다 새 자료가 있을 때만 실행. 각각 장단점을 쉬운 말로 보여주고, 내가 고른 조건을 한 문장으로 정리해줘.', '시작 조건 하나를 직접 골라요.', 'WORKBENCH'),
      prompt('자동 처리 범위와 멈출 조건 정하기', '개인정보, 가격, 계좌번호, 환불, 예약 변경이나 판단하기 어려운 문제가 나오면 AI가 멈추고 물어보게 하세요.', '내 반자동화의 자동 처리 범위와 멈출 조건을 표로 만들어줘. 자동 처리: 요약·분류·초안. 새 자료가 있을 때만 실행하는 방식이면 새 자료 확인도 포함해. 반드시 중단하고 물어볼 것: 개인정보, 가격, 계좌번호, 환불, 예약 변경, 판단하기 어려운 내용. 원본 저장·수정·발송은 금지해.', '자동으로 처리할 일과 멈추고 물어볼 조건이 나뉘었는지 확인해요.'),
      prompt('마지막 확인 항목 정하기', 'AI가 만든 초안을 내가 직접 확인하세요. 내가 승인한 뒤에만 다음 행동을 하도록 정해요.', 'AI가 만든 결과를 내가 마지막으로 확인할 목록을 만들어줘. 사용한 자료, 빠진 정보, 개인정보, 숫자와 가격, 외부 발송 여부를 포함해 5개 이하 체크 항목으로 정리해줘.', '내가 직접 확인할 목록이 있는지 보세요.'),
      action('예약 작업 화면 열기', '지금 쓰는 앱에서 예약 작업이나 자동화 메뉴를 여세요. 아직 저장하지 마세요.', '예약 작업 화면을 열었는지 확인해요. 저장 버튼은 지금 누르지 마세요.', 'SPOTLIGHT', undefined, [
        { src: '/assets/tutorials/setup/codex-app-sidebar.png', alt: 'Codex 왼쪽 메뉴의 Scheduled 위치' },
        { src: '/assets/tutorials/setup/claude-app-sidebar.png', alt: 'Claude 왼쪽 메뉴의 예정됨 위치' },
      ]),
      prompt('예약할 때 쓸 요청문 만들기', '정시 실행은 파일 없이 진행하세요. 새 자료가 있을 때만 실행한다면 개인정보를 가린 내 파일로 시험하세요.', '매주 [요일] [시간]에 [AI 업무 설명서 이름]으로 [요약·분류·답장 초안]을 준비해줘. 정시 실행을 골랐다면 파일 없이 시작해. 새 자료가 있을 때만 실행한다면 확인할 메일함이나 시트, 폴더를 나에게 먼저 물어보고 그곳만 확인해. 새 내용이 없으면 ‘새 내용 없음’만 알리고 멈춰. 원본 수정과 외부 발송은 하지 말고, 사용한 자료와 초안을 함께 보여줘. 개인정보·가격·계좌번호·환불·예약 변경·판단이 어려운 내용은 멈추고 나에게 물어봐. 예약하기 전에 지금 같은 조건으로 한 번 시험 실행하고 빠진 정보나 위험한 부분을 알려줘.', '내 상황에 맞는 예약 요청문이 나왔는지 확인해요.'),
      prompt('예약 전 한 번 실행하기', '예약하기 전에 같은 조건으로 한 번 시험해 보세요. AI가 한 일과 내가 확인할 부분을 살펴봐요.', '예약하기 전 지금 같은 조건으로 한 번 시험 실행해줘. 시작 조건 → 사용한 자료(있을 때만) → AI가 한 일 → 만들어진 결과 → 내가 확인할 부분 순서로 보여줘. 원본 수정·외부 발송은 하지 마.', '시험 결과와 내가 확인할 항목이 나왔는지 보세요.'),
      prompt('정보가 부족할 때 멈추는지 시험하기', '정시 실행은 시작 시간이 빠졌을 때, 자료 확인은 내 파일에 필요한 값이 빠졌을 때 AI가 멈추고 물어보는지 확인하세요.', '예약하기 전 정시 실행이면 시작 시간을 비워 두고 파일 없이 시험해줘. 새 자료가 있을 때만 실행한다면 내 자료에서 필요한 값을 읽을 수 없을 때 어떻게 할지 보여줘. 추측해서 결과를 만들지 말고, 처리하지 못한 이유·빠진 정보·사람이 확인할 내용을 보여줘. 원본 수정·외부 발송·예약 생성은 하지 마.', 'AI가 추측하지 않고 멈춘 이유와 필요한 정보를 알려 주는지 확인해요.'),
      prompt('시험 결과를 보고 요청문 고치기', '시험에서 빠진 정보나 위험한 부분을 찾아 고친 뒤, 다시 확인하세요.', '방금 시험 결과에서 빠진 정보, 위험한 부분, 너무 넓게 처리한 부분을 찾아 예약 프롬프트 수정안을 보여줘. 왜 고쳤는지 한 줄씩 설명하고 내가 승인하기 전에는 저장하지 마.', '어떤 문장을 왜 고치는지 확인해요.'),
      prompt('승인한 예약 작업만 만들기', '시험을 통과하고 내가 승인한 요청문으로만 예약을 만드세요. 첫 3회 실행 결과는 직접 확인해요.', '내가 승인한 예약 프롬프트만 만들어줘. 만들기 직전에 실행 시간, 시작 조건, 자동 처리 범위, 멈출 조건, 마지막 확인 항목을 다시 보여주고 내 승인을 기다려. 첫 3회 결과는 내가 직접 검토해야 한다는 알림을 남겨줘.', '내가 승인한 설정만 만들어졌는지 확인해요.'),
      action('예약 목록과 다음 실행을 확인하기', '지금 쓰는 앱의 예약 목록에서 새로 만든 작업 이름, 상태, 다음 실행 시간을 확인하세요.', '예약 목록과 다음 실행 시간이 보이는지 살펴봐요.'),
      action('수정과 중지 위치를 확인하기', '문제가 생겼을 때 쓸 수정 버튼과 일시 중지 버튼을 예약 목록에서 찾아보세요. 지금은 중지하지 마세요.', '어디에서 수정하고 일시 중지하는지 확인해요.'),
      retro(15, '업무 자동화 2. 실행 시간과 사람의 확인 정하기'),
    ],
  },
];

const toPage = (day: TutorialDay, step: TutorialStep, index: number): OneActionPage => {
  const hasImages = Boolean(step.image || step.images?.length);
  const isRetro = step.kind === 'RETRO';
  const prompt = step.copyText;
  return {
    id: day.day === 12 && index > 0 ? `d12-${String(index).padStart(2, '0')}` : `d${day.day}-${String(index + 1).padStart(2, '0')}`,
    kind: isRetro ? 'RETRO' : 'ACTION',
    view: isRetro ? 'WORKBOOK' : hasImages ? 'SPOTLIGHT' : prompt ? 'PROMPT' : 'WORKBENCH',
    title: step.action,
    description: step.detail,
    action: prompt ? '요청문을 복사해 AI 앱에서 실행하세요.' : step.action,
    prompt,
    image: step.image,
    images: step.images,
  };
};

const verified = '2026-07-16';
const official = (label: string, href: string, publisher: string, accessNote: string) => ({ label, href, publisher, verifiedAt: verified, accessNote });
const technical = (title: string, body: string) => [{ title, body }];

const week3Pages = (day: TutorialDay): OneActionPage[] => {
  const steps = day.steps as TutorialStep[];
  const pages = steps.flatMap((step, index) => {
    const page = toPage(day, step, index);

    if (day.day === 11 && index === 0) {
      const trackPage = (track: AppChoice, title: string, prompt: string, image: { src: string; alt: string }, link: ReturnType<typeof official>) => ({
        ...page,
        id: `d11-01-${track}`,
        track,
        title,
        description: track === 'codex'
          ? 'Codex에서는 현재 작업 폴더의 AGENTS.md만 찾아보세요. 기존 내용은 바꾸지 마세요.'
          : 'Claude Cowork에서는 현재 프로젝트의 Project instructions 위치만 찾아보세요. 기존 내용은 바꾸지 마세요.',
        prompt,
        ...(track === 'codex' ? { image, images: undefined } : { view: 'PROMPT' as const, image: undefined, images: undefined }),
        officialLinks: [link],
      });
      return [
        trackPage('codex', 'Codex 규칙 파일 찾기', '현재 작업 폴더의 AGENTS.md를 찾아줘. 없으면 만들 위치를 알려주고, 있으면 내용을 바꾸지 말고 보여줘. 다른 폴더의 규칙 파일은 건드리지 마.', { src: '/assets/tutorials/week3/screenshots/d11-agents-md-official.png', alt: 'OpenAI 공식 AGENTS.md 안내 문서 화면' }, official('AGENTS.md 공식 안내', 'https://learn.chatgpt.com/docs/agent-configuration/agents-md', 'OpenAI', '로그인이 필요할 수 있어요.')),
        trackPage('claude', 'Claude Cowork 프로젝트 지침 찾기', '현재 Claude Cowork 프로젝트의 Project instructions 위치를 알려줘. 기존 지침은 바꾸지 말고, 다른 프로젝트나 파일은 건드리지 마.', { src: '/assets/tutorials/week3/screenshots/d11-claude-md-official.png', alt: 'Anthropic 공식 프로젝트 지침 안내 화면' }, official('Claude Cowork 프로젝트 안내', 'https://support.claude.com/en/articles/14116274-organize-your-tasks-with-projects-in-claude-cowork', 'Anthropic', '로그인이 필요할 수 있어요.')),
      ];
    }

    if (day.day === 12 && index === 0) return [{ ...page, id: 'd12-prep-audio', skipLabel: '녹음 파일이 없어요 · 13일차로' }];
    if (day.day === 12 && index === 1) return [{ ...page, officialLinks: [official('클로바노트 시작', 'https://clovanote.naver.com/', 'NAVER', '로그인이 필요해요.')] }];
    if (day.day === 12 && index === 2) return [{ ...page, officialLinks: [official('PC 시작 안내', 'https://help.naver.com/service/24269/contents/12812?lang=ko&osType=PC', 'NAVER', 'PC용 도움말이에요. 로그인이나 이용 조건이 있을 수 있어요.')] }];
    if (day.day === 12 && index === 6) return [{ ...page, officialLinks: [official('다운로드 안내', 'https://help.naver.com/service/24269/contents/12831?lang=ko&osType=PC', 'NAVER', 'PC용 도움말이에요. 로그인이나 이용 조건이 있을 수 있어요.')] }];

    if (day.day === 13 && index === 0) return [{
      ...page,
      title: '회의록 정리 도우미와 양식 만들기',
      description: '원본은 그대로 두고 회의록을 정리하는 도우미와 양식을 만들어요.',
      prompt: '현재 작업 폴더에 회의록 정리 도우미와 회의록 양식을 만들어줘. 폴더에 접근할 수 있고 내가 승인하면 SKILL.md와 templates/meeting-minutes.md에 저장해. 폴더에 접근할 수 없으면 채팅에 SKILL과 양식 초안을 보여줘. 음성 기록 원본은 수정하지 마. 회의 제목·일시·참석자·결정 사항·담당자·기한·논의 내용·확인 필요 항목 형식으로 정리해. 원본에 없는 내용은 추측하지 말고 [확인 필요]로 표시해. 파일을 만들기 전에는 바꿀 파일과 계획을 먼저 보여줘.',
      technicalDetails: technical('파일 구조 보기', '도우미 지침은 SKILL.md에 두고 회의록 양식은 templates/meeting-minutes.md에 둬요.'),
    }];

    if (day.day === 14 && index >= 1 && index <= 5) {
      const titles = ['이름과 역할', '언제 쓰는지', '처리 순서', '참고 자료', '시험 방법'];
      const build = ['이름과 역할(BUILD의 B, 기본 설정)', '언제 쓰는지(BUILD의 U, 사용 사례 정의)', '처리 순서(BUILD의 I, 지침과 행동)', '참고 자료(BUILD의 L, 참고 자료와 예시)', '시험 방법(BUILD의 D, 배포와 시험)'];
      return [{ ...page, title: titles[index - 1], technicalDetails: technical('BUILD 용어 보기', build[index - 1]) }];
    }

    if (page.id === 'd15-06') return [{ ...page, skipLabel: '새 자료를 확인할 파일이 없어요 · 16일차로' }];
    if (day.day === 15 && index === 4) {
      const capability: OneActionPage = {
        id: 'd15-capability', kind: 'ACTION', view: 'PROMPT', title: '예약 기능을 먼저 확인하세요',
        description: '예약 기능을 확인하세요. 새 자료가 있을 때만 실행한다면 자료를 읽을 수 있는지도 확인해요. 필요한 기능이 없으면 직접 한 번만 실행해요.',
        action: '요청문을 복사해 AI 앱에서 실행하세요.',
        prompt: '지금 선택한 앱에서 예약 작업을 만들 수 있는지 확인해줘. 새 자료가 있을 때만 실행한다면 자료 접근도 확인해. 로그인·플랜·관리자 제한을 알려줘. 필요한 기능이 없으면 오늘 한 번만 실행할 최소 수동 요청문과 내가 직접 캘린더·휴대폰 알림을 설정하는 방법을 제시해. 자동 예약이 만들어진 것처럼 말하지 말고, 저장·수정·발송·가격·환불·예약 변경은 하지 마.',
      };
      const schedule = (track: AppChoice, image: { src: string; alt: string }, link: ReturnType<typeof official>): OneActionPage => ({
        ...page, id: `d15-05-${track}`, track, image: undefined, images: [image], officialLinks: [link],
        description: `${track === 'codex' ? 'Codex Automations' : 'Claude Cowork의 Scheduled → New task'} 화면만 열어 보세요. 아직 저장하지 마세요.`,
      });
      return [
        capability,
        schedule('codex', { src: '/assets/tutorials/automations/screenshots/d05-codex-automations-official.png', alt: 'Codex Automations 공식 화면' }, official('Codex Automations', 'https://developers.openai.com/codex/app/automations', 'OpenAI', '로그인하거나 지원 요금제를 써야 할 수 있어요.')),
        schedule('claude', { src: '/assets/tutorials/automations/screenshots/d05-claude-schedule-official.png', alt: 'Claude Cowork 예약 작업 공식 화면' }, official('Claude Cowork 예약 작업', 'https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork', 'Anthropic', '로그인, 지원 요금제나 관리자 설정이 필요할 수 있어요.')),
      ];
    }

    if (day.day === 13 && step.kind !== 'RETRO') return [{
      ...page,
      description: `${page.description} AI가 폴더를 열 수 있고 내가 승인했다면 파일에 저장해요. 폴더를 열 수 없으면 AI에게 SKILL과 양식 초안을 채팅에서 보여 달라고 하세요.`,
      prompt: `${page.prompt}\n\n폴더에 접근하고 내가 승인하면 파일에 저장해. 폴더에 접근할 수 없으면 채팅에 SKILL과 양식 초안을 보여줘.`,
    }];
    if (day.day === 14 && index === 6) return [{
      ...page,
      description: `${page.description} AI가 폴더를 열 수 있고 내가 승인했다면 저장해요. 폴더를 열 수 없으면 AI에게 스킬 초안을 채팅에서 보여 달라고 하세요.`,
      prompt: `${page.prompt}\n\n폴더에 접근하고 내가 승인하면 저장해. 폴더에 접근할 수 없으면 채팅에 스킬 초안을 보여줘.`,
    }];
    return [page];
  });

  return [
    {
      id: `d${day.day}-start`, kind: 'START', view: 'FOCUS', title: day.title,
      ...(day.day === 13 ? { skipLabel: '녹취록이 없어요 · 14일차로' } : {}),
      subtitle: day.outcome, description: day.outcome, action: '오늘의 실습 시작하기', outcome: day.outcome,
      flow: steps.map((step) => step.action),
    },
    ...pages,
  ];
};

export const week3CourseDays: OneActionTutorialDay[] = legacyWeek3Days.map((day) => ({
  day: day.day,
  week: day.week,
  theme: day.theme,
  title: day.title,
  outcome: day.outcome,
  status: day.status,
  appTrack: 'unified',
  time: day.time,
  readyLabel: day.readyLabel,
  experience: 'one-action',
  pages: week3Pages(day),
}));
