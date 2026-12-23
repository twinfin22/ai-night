export interface TutorialModuleMeta {
  key: string;
  href: string;
  label: string;
  title: string;
  body: string;
  outputs: string[];
}

const setupModule: TutorialModuleMeta = {
  key: 'setup',
  href: '/modules/setup/',
  label: '작업 준비',
  title: '1. AI 사용 설정하기',
  body: '수업에 쓸 앱을 켜고 내 파일을 모아 둘 폴더를 하나 만들어요. 나중에 다시 열어서 이어서 일할 수 있어요.',
  outputs: ['작업 폴더', '내 말투 규칙'],
};

const firstPromptModule: TutorialModuleMeta = {
  key: 'firstPrompt',
  href: '/modules/first-prompt/',
  label: '첫 지시',
  title: '2. 첫 프롬프트 만들기',
  body: '짧게 요청했을 때와 구체적으로 요청했을 때 어떤 답이 나오는지 비교해 봐요.',
  outputs: ['내 첫 AI 작업 지시서'],
};

const feedbackModule: TutorialModuleMeta = {
  key: 'feedback',
  href: '/modules/feedback/',
  label: '피드백',
  title: '3. AI에게 피드백 받기',
  body: '답이 마음에 안 들면 처음 요청을 고쳐 다시 시켜요. AI에게 내 아이디어를 혹평해 달라고 요청하고 빈틈을 찾아요.',
  outputs: ['프롬프트 고쳐 쓰기 비교', '혹평→개선 메모', '내 피드백 요청문'],
};

const skillModule: TutorialModuleMeta = {
  key: 'skill',
  href: '/modules/skill/',
  label: '스킬',
  title: '3+a. 스킬 만들기',
  body: '지난 시간에 만든 피드백 요청문을 스킬 파일로 바꿔요. 다음부터는 AI에게 짧게 요청하면 돼요.',
  outputs: ['내 첫 스킬 파일', '새 대화에서 한마디로 불러 쓰는 방법'],
};

const websiteModule: TutorialModuleMeta = {
  key: 'website',
  href: '/modules/website/',
  label: '웹사이트',
  title: '4. 웹사이트 만들기',
  body: '내 사업이 누구에게 무엇을 해 주는지 한 장으로 정리해요. 손님이 바로 문의할 수 있는 버튼도 만들어요.',
  outputs: ['첫 화면 문장', '페이지 순서', '문의 버튼'],
};

const githubVercelModule: TutorialModuleMeta = {
  key: 'githubVercel',
  href: '/modules/github-vercel/',
  label: '공개 링크',
  title: '4+a. 웹사이트 공유하기 (깃허브&버셀)',
  body: '컴퓨터에 있는 작업물을 GitHub에 보관하고 Vercel에서 다른 사람에게 보낼 링크를 만들어요.',
  outputs: ['GitHub 보관함', 'Vercel 공개 주소', '다시 고친 뒤 확인하는 방법'],
};

const blogModule: TutorialModuleMeta = {
  key: 'blog',
  href: '/modules/blog/',
  label: '블로그',
  title: '5. 블로그 글쓰기 자동화',
  body: '후기, 안내문, 자주 듣는 질문 중 하나를 골라 블로그 글의 뼈대부터 만들어요.',
  outputs: ['독자 질문 1개', '글 뼈대', '고쳐 쓸 초안'],
};

export const tutorialModules = [
  setupModule,
  firstPromptModule,
  feedbackModule,
  skillModule,
  websiteModule,
  githubVercelModule,
  blogModule,
];

export const tutorialMeta = {
  setup: setupModule,
  firstPrompt: firstPromptModule,
  feedback: feedbackModule,
  skill: skillModule,
  website: websiteModule,
  githubVercel: githubVercelModule,
  blog: blogModule,
};
