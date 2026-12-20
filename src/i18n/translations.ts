import { Language } from '../types';

export const UI_COPY = {
  brand: 'NeuroBridge',
  nav: {
    welcome: { ko: '시작 화면', en: 'Welcome' },
    onboarding: { ko: '온보딩', en: 'Onboarding' },
    dashboard: { ko: '홈 대시보드', en: 'Dashboard' },
    workspace: { ko: '적응형 학습실', en: 'Workspace' },
    lessons: { ko: '학습 모드', en: 'Lesson Modes' },
    analytics: { ko: '학습 분석', en: 'Analytics' },
    settings: { ko: '접근성 설정', en: 'Settings' },
  },
  common: {
    korean: '한국어',
    english: 'English',
    next: { ko: '다음', en: 'Next' },
    back: { ko: '이전', en: 'Back' },
    save: { ko: '저장', en: 'Save' },
    cancel: { ko: '취소', en: 'Cancel' },
    close: { ko: '닫기', en: 'Close' },
    reset: { ko: '초기화', en: 'Reset' },
    start: { ko: '시작하기', en: 'Start' },
    continue: { ko: '이어서 학습', en: 'Continue' },
    open: { ko: '열기', en: 'Open' },
    minutes: { ko: '분', en: 'min' },
    completed: { ko: '완료', en: 'Completed' },
    inProgress: { ko: '진행 중', en: 'In progress' },
    notStarted: { ko: '시작 전', en: 'Not started' },
    prototypeNotice: {
      ko: '연구 프로토타입 안내: 본 앱의 추천 기능은 규칙 기반 데모 로직이며, 의학적 진단이나 임상적으로 검증된 도구가 아닙니다.',
      en: 'Research prototype notice: Recommendations use transparent rule-based demo logic and are not a medical diagnosis or clinically validated tool.',
    },
    localOnlyNotice: {
      ko: '모든 학습 데이터와 설정은 외부 서버 전송 없이 이 기기의 브라우저(localStorage)에만 저장됩니다.',
      en: 'All preferences and study records stay strictly in your browser (localStorage) with zero external tracking.',
    },
    demoDataBadge: {
      ko: '로컬 데모 데이터 기반',
      en: 'Local demo data',
    },
    visualMode: { ko: '시각 중심', en: 'Visual' },
    writtenMode: { ko: '텍스트 중심', en: 'Written' },
    audioMode: { ko: '청각 지원', en: 'Audio-Friendly' },
    skipToContent: { ko: '본문으로 바로 이동', en: 'Skip to main content' },
    focusMode: { ko: '집중 모드', en: 'Focus Mode' },
    exitFocusMode: { ko: '메뉴 표시', en: 'Show Menu' },
  },
  tracks: {
    neuroscience: { ko: '인지신경과학 기초', en: 'Cognitive Neuroscience' },
    data_literacy: { ko: '데이터 리터러시', en: 'Data Literacy' },
    academic_writing: { ko: '학술 글쓰기 전략', en: 'Academic Writing' },
    systems_thinking: { ko: '시스템 사고', en: 'Systems Thinking' },
  },
  welcome: {
    eyebrow: {
      ko: '신경다양성 학습 지원 · 대학 연구 프로토타입',
      en: 'Neurodivergent Learning Support · University Research Prototype',
    },
    title: {
      ko: '모든 뇌의 리듬에 맞춘 적응형 학습 환경',
      en: 'Adaptive learning designed around how your mind works',
    },
    subtitle: {
      ko: 'NeuroBridge는 시각·텍스트·청각 학습 모드 전환, 정보 분할 제시, 감각 친화적 인터페이스를 통해 학습자 스스로 가장 편안한 속도와 방식을 선택하도록 돕습니다.',
      en: 'NeuroBridge lets learners switch between visual, written, and audio-friendly modes while adapting information density and sensory comfort to their own pace.',
    },
    entryTitle: { ko: '학습 공간 입장', en: 'Enter Your Study Space' },
    entryDesc: {
      ko: '회원가입 없이 바로 연구 데모로 체험하거나, 로컬 프로필 이름을 설정해 개인화 설정을 저장할 수 있습니다.',
      en: 'Explore immediately as a guest or set a local profile name to save preferences on this device.',
    },
    guestTab: { ko: '게스트 데모 체험', en: 'Guest Demo' },
    profileTab: { ko: '로컬 프로필 설정', en: 'Local Profile' },
    nameLabel: { ko: '학습자 이름 또는 닉네임', en: 'Display Name' },
    namePlaceholder: { ko: '예: 김하은', en: 'e.g., Haeun Kim' },
    emailLabel: { ko: '이메일 (로컬 저장용 선택 사항)', en: 'Email (optional, stored locally)' },
    trackLabel: { ko: '관심 학습 분야', en: 'Primary Study Track' },
    consentLabel: {
      ko: '본 프로토타입이 의학적 진단 도구가 아니며, 모든 데이터가 브라우저 내부에만 저장됨을 이해했습니다.',
      en: 'I understand this is a non-clinical research prototype and all data is stored locally in my browser.',
    },
    consentError: {
      ko: '계속 진행하려면 개인정보 및 연구 안내에 동의해 주세요.',
      en: 'Please confirm the privacy and research notice to continue.',
    },
    viewPrivacy: { ko: '개인정보 및 연구 윤리 안내 보기', en: 'Read privacy & research ethics notice' },
    startOnboardingBtn: { ko: '맞춤형 온보딩 시작 (4단계)', en: 'Start 4-Step Onboarding' },
    enterDashboardBtn: { ko: '대시보드로 바로 이동', en: 'Go Directly to Dashboard' },
    featureListTitle: { ko: '핵심 지원 영역', en: 'Core Research Modules' },
    features: [
      {
        title: { ko: '멀티모달 학습 전환', en: 'Multimodal Lesson Switching' },
        desc: {
          ko: '동일한 핵심 개념을 인터랙티브 시각 도표, 단계별 텍스트, 음성 낭독 모드로 자유롭게 전환합니다.',
          en: 'Move smoothly between interactive visual models, chunked text, and paced narration for the same concept.',
        },
      },
      {
        title: { ko: '인지 부하 조절 환경', en: 'Adaptive Cognitive Load' },
        desc: {
          ko: '실시간 컨디션 체크인에 따라 정보 밀도를 줄이거나 휴식 알림 타이머를 조정합니다.',
          en: 'Use in-session check-ins to switch to shorter reading chunks or trigger calm break reminders.',
        },
      },
      {
        title: { ko: '접근성 및 감각 제어', en: 'Sensory & Reading Controls' },
        desc: {
          ko: '저자극 웜 페이퍼 테마, 글자 크기, 줄 간격, 읽기 가이드라인, 모션 감소를 즉시 적용합니다.',
          en: 'Apply warm paper contrast, text scaling, spacing, reading ruler, and reduced motion live.',
        },
      },
    ],
    aboutTitle: { ko: 'NeuroBridge 소개', en: 'About NeuroBridge' },
    aboutNav: { ko: '소개', en: 'About' },
    aboutSubtitle: {
      ko: '대학 연구 및 혁신 발표를 위한 적응형 학습 인터페이스 프로토타입',
      en: 'An adaptive learning interface prototype designed for university research and innovation',
    },
    aboutCards: [
      {
        label: { ko: '교육적 문제', en: 'Educational Problem' },
        desc: {
          ko: '획일화된 디지털 학습 환경은 빽빽한 텍스트, 높은 시각 자극, 고정된 속도로 인해 다양한 인지·감각적 선호를 지닌 학습자에게 불필요한 외재적 인지 부하를 유발합니다.',
          en: 'One-size-fits-all learning platforms rely on dense text, rigid pacing, and high visual clutter—creating avoidable cognitive friction for diverse learners.',
        },
      },
      {
        label: { ko: '제안하는 해결책', en: 'Proposed Solution' },
        desc: {
          ko: '학습자가 스스로 시각 시뮬레이션, 단계별 분할 텍스트, 음성 낭독 모드를 자유롭게 전환하고, 집중 리듬·테마·가독성 옵션을 직접 조절하는 학습자 주도형 환경을 제안합니다.',
          en: 'NeuroBridge puts learners in control of multimodal format switching (visual, chunked text, audio narration), session pacing, and live sensory comfort settings.',
        },
      },
      {
        label: { ko: '기술적 접근 방식', en: 'Technical Approach' },
        desc: {
          ko: 'React, TypeScript, Tailwind CSS, 브라우저 내장 Web Speech API 및 인터랙티브 SVG 모델을 활용해 유료 API나 외부 서버 전송 없이 localStorage 기반으로 구현했습니다.',
          en: 'Built with React, TypeScript, Tailwind CSS, browser-native Web Speech synthesis, interactive SVG models, and localStorage persistence with no paid APIs.',
        },
      },
    ],
    privacyModalTitle: { ko: '개인정보 보호 및 연구 윤리 안내', en: 'Privacy & Research Ethics Notice' },
    privacyItems: [
      {
        ko: '외부 전송 없음: 모든 데이터는 기기 내부 브라우저(localStorage)에만 저장되며, 외부 API 키나 비공개 자격 증명을 노출·사용하지 않습니다.',
        en: 'Zero external collection: all records remain in browser localStorage, and no API keys or private credentials are exposed or used.',
      },
      {
        ko: '민감한 의료 정보 미수집: 진단명, 병력, 건강 상태 등 어떠한 민감한 의료·생체 정보도 입력받거나 저장하지 않습니다.',
        en: 'No sensitive medical data: NeuroBridge never requests, collects, or stores diagnoses, health records, or biometric data.',
      },
      {
        ko: '비의료적 목적 및 추천 투명성: 본 앱은 의학적 진단이나 임상적으로 검증된 도구가 아니며, 추천 결과는 온보딩 선호도와 앱 내 학습 상호작용을 반영한 규칙 기반 데모 제안입니다.',
        en: 'Non-clinical scope & transparent rules: not a medical diagnosis or clinically validated tool. Suggestions reflect transparent rules driven by onboarding choices and in-app interactions.',
      },
      {
        ko: '데이터 통제권: 접근성 설정 화면에서 언제든지 JSON으로 내보내거나 전체 데이터를 즉시 삭제할 수 있습니다.',
        en: 'Full user control: export your records as JSON or wipe all local data at any time in Settings.',
      },
    ],
    storedDataTitle: { ko: '로컬(localStorage)에 저장되는 데이터 항목', en: 'Data Stored Locally (localStorage)' },
    storedDataItems: [
      {
        ko: 'neurobridge_lang: 선택한 인터페이스 언어(ko / en)',
        en: 'neurobridge_lang: selected interface language (ko / en)',
      },
      {
        ko: 'neurobridge_prototype_state_v1 — 프로필: 표시 이름, 선택 이메일(로컬 전용), 관심 학습 분야, 동의 시각',
        en: 'neurobridge_prototype_state_v1 — Profile: display name, optional local email, study track, consent timestamp',
      },
      {
        ko: '선호 및 접근성 설정: 선호 모드, 읽기 밀도, 세션 길이, 테마, 글자 크기, 줄 간격, 자간, 모션 감소, 읽기 가이드',
        en: 'Preferences & Accessibility: preferred modes, density, focus length, theme, font scale, spacing, reduced motion, reading ruler',
      },
      {
        ko: '학습 기록: 모듈 완료 상태, 퀴즈 점수, 개인 메모, 집중 세션 로그(초기 데모 데이터와 구분 표시), 인지 부하 체크인 기록',
        en: 'Learning Activity: module completion, quiz scores, personal notes, session logs (tagged separately from demo records), comfort check-ins',
      },
    ],
  },
  onboarding: {
    title: { ko: '4단계 맞춤형 학습 프로필 설정', en: '4-Step Personalized Onboarding' },
    subtitle: {
      ko: '정답은 없습니다. 지금 가장 편안하게 느껴지는 학습 방식을 선택하시면 프로토타입 환경을 맞춰드립니다.',
      en: 'There are no right or wrong answers. Choose what feels comfortable right now to tailor the workspace.',
    },
    stepLabel: { ko: '단계', en: 'Step' },
    completeBtn: { ko: '설정 저장 후 대시보드로 이동', en: 'Save Preferences & Enter Dashboard' },
    previewTitle: { ko: '실시간 환경 미리보기', en: 'Live Recommendation Preview' },
    steps: [
      {
        title: { ko: '선호하는 정보 처리 방식', en: 'Information Processing Modes' },
        desc: {
          ko: '새 개념을 배울 때 도움이 되는 모드를 모두 선택하고, 기본 시작 모드를 정하세요.',
          en: 'Select the modes that help you absorb new ideas and pick your default starting format.',
        },
      },
      {
        title: { ko: '집중 리듬과 세션 호흡', en: 'Focus Rhythm & Pacing' },
        desc: {
          ko: '부담 없이 몰입할 수 있는 시간 길이와 휴식 방식을 선택해 주세요.',
          en: 'Choose a sustainable focus duration and how you prefer tasks to be paced.',
        },
      },
      {
        title: { ko: '시각·감각 편안함 설정', en: 'Sensory & Reading Comfort' },
        desc: {
          ko: '선택한 테마와 읽기 옵션은 즉시 화면 전체에 반영됩니다.',
          en: 'Theme and reading adjustments preview immediately across the interface.',
        },
      },
      {
        title: { ko: '학습 목표 및 안내 확인', en: 'Learning Goals & Consent' },
        desc: {
          ko: '관심 주제를 고르고, 규칙 기반 데모 추천 및 로컬 저장 안내를 확인해 주세요.',
          en: 'Select focus topics and confirm local-only prototype preferences.',
        },
      },
    ],
    modeDescriptions: {
      visual: {
        ko: '관계도와 인터랙티브 시뮬레이션으로 흐름을 먼저 파악합니다.',
        en: 'Grasp relationships first with interactive diagrams and visual flows.',
      },
      written: {
        ko: '구조화된 텍스트와 핵심 문단 분할 카드로 차근차근 읽습니다.',
        en: 'Read structured prose with optional bite-sized summary chunks.',
      },
      audio: {
        ko: '브라우저 음성 낭독과 문장 하이라이트로 편안하게 듣습니다.',
        en: 'Follow paced speech narration with synchronized sentence highlighting.',
      },
    },
    primaryModeLabel: { ko: '기본 시작 모드 선택', en: 'Default Starting Mode' },
    chunkingLabel: { ko: '기본 텍스트 제시 밀도', en: 'Default Text Density' },
    chunkingOptions: {
      full: { ko: '전체 문단 보기', en: 'Full paragraphs' },
      chunked: { ko: '단계별 분할 카드 (권장)', en: 'Chunked step cards' },
      summary: { ko: '핵심 요약 중심', en: 'Key takeaways only' },
    },
    sessionLengthLabel: { ko: '한 번의 집중 세션 길이', en: 'Preferred Focus Block' },
    breakReminderLabel: { ko: '세션 종료 시 휴식 전환 안내 표시', en: 'Show gentle break prompt after each block' },
    microGoalsLabel: { ko: '큰 과제를 작은 체크 단계로 나누어 표시', en: 'Break lessons into small micro-steps' },
    noiseLabel: { ko: '주변 자극 및 환경 민감도', en: 'Sensory Distraction Preference' },
    noiseOptions: {
      quiet: { ko: '조용하고 정돈된 화면 선호', en: 'Minimal & quiet interface' },
      gentle: { ko: '부드러운 안내와 알림 허용', en: 'Gentle prompts allowed' },
      flexible: { ko: '자유로운 탐색 선호', en: 'Flexible exploration' },
    },
    dailyTargetLabel: { ko: '일일 목표 학습 시간', en: 'Daily Study Goal' },
    goalsLabel: { ko: '관심 있는 학습 주제 (복수 선택 가능)', en: 'Topics of Interest' },
    ruleSummary: {
      ko: '이 추천은 선택하신 선호도 항목에 따라 자동으로 계산된 로컬 프로토타입 설정이며, 언제든지 접근성 설정에서 변경할 수 있습니다.',
      en: 'These preferences are generated by local prototype rules based solely on your selections and can be edited anytime.',
    },
  },
  dashboard: {
    greeting: { ko: '안녕하세요,', en: 'Welcome back,' },
    subGreeting: {
      ko: '오늘의 학습 환경이 저장된 선호도에 맞춰 준비되어 있습니다.',
      en: 'Your study environment is tailored to your saved learning preferences.',
    },
    resumeBtn: { ko: '적응형 학습실 열기', en: 'Open Adaptive Workspace' },
    reconfigureBtn: { ko: '온보딩 다시 설정', en: 'Update Onboarding' },
    summaryLabels: {
      focusMinutes: { ko: '누적 집중 시간', en: 'Focused Minutes' },
      completedModules: { ko: '완료한 모듈', en: 'Completed Modules' },
      sessionsLogged: { ko: '기록된 세션', en: 'Logged Sessions' },
      dailyGoal: { ko: '일일 목표 설정', en: 'Daily Goal' },
    },
    recommendationsTitle: { ko: '맞춤 학습 추천', en: 'Personalized Recommendations' },
    recommendationsSubtitle: {
      ko: '온보딩 선호도와 최근 학습 상호작용(모듈 완료·체크인 등)을 바탕으로 생성된 규칙 기반 제안이며, 임상적으로 검증되지 않았습니다.',
      en: 'Rule-based suggestions updated from your onboarding preferences and in-app interactions (not clinically validated).',
    },
    modulesTitle: { ko: '핵심 학습 모듈', en: 'Curriculum Modules' },
    modulesSubtitle: {
      ko: '각 모듈은 시각·텍스트·청각 3가지 학습 모드를 모두 제공합니다.',
      en: 'Every module supports visual, written, and audio-friendly modes.',
    },
    modesTried: { ko: '체험한 모드', en: 'Modes explored' },
    bestQuiz: { ko: '최고 퀴즈 점수', en: 'Best check score' },
  },
  workspace: {
    title: { ko: '적응형 학습실', en: 'Adaptive Learning Workspace' },
    selectModule: { ko: '학습 모듈', en: 'Module' },
    timerLabel: { ko: '집중 타이머', en: 'Focus Timer' },
    startTimer: { ko: '시작', en: 'Start' },
    pauseTimer: { ko: '일시정지', en: 'Pause' },
    resetTimer: { ko: '초기화', en: 'Reset' },
    breakPromptTitle: { ko: '잠시 휴식을 취해 보세요', en: 'Time for a short pause' },
    breakPromptDesc: {
      ko: '설정하신 집중 세션이 완료되었습니다. 2분간 시선을 멀리 두거나 가볍게 스트레칭한 뒤 이어서 학습하세요.',
      en: 'Your focus block is complete. Rest your eyes for two minutes or stretch before continuing.',
    },
    logSessionBtn: { ko: '현재 세션 기록 저장', en: 'Log Session Progress' },
    sessionLoggedToast: { ko: '학습 세션이 로컬 분석 기록에 저장되었습니다.', en: 'Study session saved to local analytics.' },
    checkInTitle: { ko: '현재 인지 부하 체크인', en: 'In-Session Comfort Check-In' },
    checkInDesc: {
      ko: '지금 내용이 얼마나 부담스럽게 느껴지나요? 선택에 따라 화면 구성이 조정됩니다.',
      en: 'How manageable does this material feel right now? Selecting adapts the view immediately.',
    },
    loadLevels: {
      calm: { ko: '여유로움', en: 'Calm' },
      moderate: { ko: '적정함', en: 'Moderate' },
      high: { ko: '다소 부담됨', en: 'Heavy' },
    },
    adaptiveResponses: {
      calm: {
        ko: '좋은 컨디션입니다. 현재 모드를 유지하며 자유롭게 탐구해 보세요.',
        en: 'Comfortable pace. Keep exploring in your current mode.',
      },
      moderate: {
        ko: '부담을 줄이기 위해 텍스트 제시를 단계별 분할 카드로 조정했습니다.',
        en: 'Adjusted written density to chunked cards for easier scanning.',
      },
      high: {
        ko: '핵심 요약 보기로 전환했습니다. 청각 모드를 함께 켜거나 짧은 휴식을 권장합니다.',
        en: 'Switched to summary view. Consider audio mode or a brief breathing pause.',
      },
    },
    notesTitle: { ko: '나만의 학습 메모 (자동 저장)', en: 'Study Notes (Auto-Saved)' },
    notesPlaceholder: {
      ko: '이 모듈에서 기억하고 싶은 개념이나 질문을 자유롭게 적어보세요...',
      en: 'Jot down takeaways, analogies, or questions for this module...',
    },
    switchAudioBtn: { ko: '청각 모드로 전환', en: 'Switch to Audio' },
    startBreakBtn: { ko: '2분 휴식 시작', en: 'Take 2-Min Break' },
  },
  lessons: {
    title: { ko: '멀티모달 학습 모드 탐색', en: 'Visual, Written & Audio Lesson Modes' },
    subtitle: {
      ko: '동일한 학습 개념을 세 가지 인지 경로로 직접 전환하며 비교 체험할 수 있습니다.',
      en: 'Compare and experience the same core concept across three distinct learning modalities.',
    },
    modeTabs: {
      visual: { ko: '시각 중심 모드', en: 'Visual Mode' },
      written: { ko: '텍스트 중심 모드', en: 'Written Mode' },
      audio: { ko: '청각 지원 모드', en: 'Audio-Friendly Mode' },
    },
    objectivesTitle: { ko: '학습 목표', en: 'Learning Objectives' },
    densityLabel: { ko: '읽기 밀도', en: 'Reading Density' },
    densityFull: { ko: '전체 문단', en: 'Full Text' },
    densityChunked: { ko: '분할 카드', en: 'Chunked' },
    densitySummary: { ko: '핵심 요약', en: 'Summary' },
    glossaryTitle: { ko: '핵심 용어 정리', en: 'Key Terms' },
    audioControls: {
      play: { ko: '낭독 재생', en: 'Play Narration' },
      pause: { ko: '일시정지', en: 'Pause' },
      stop: { ko: '정지', en: 'Stop' },
      speed: { ko: '재생 속도', en: 'Speed' },
      clickHint: {
        ko: '문장을 클릭하면 해당 위치부터 바로 하이라이트되며 재생됩니다.',
        en: 'Click any sentence to highlight and jump directly to that point.',
      },
      fallbackNote: {
        ko: '이 브라우저에서는 음성 합성이 지원되지 않거나 제한되어, 시각적 문장 추적 모드로 재생됩니다.',
        en: 'Browser speech synthesis is unavailable here; running in visual paced sentence-tracking mode.',
      },
      nowReading: { ko: '현재 읽는 문장', en: 'Active sentence' },
      ready: { ko: '재생 대기 중', en: 'Ready to play' },
    },
    quiz: {
      title: { ko: '이해도 확인 퀴즈', en: 'Quick Knowledge Check' },
      subtitle: {
        ko: '평가가 아닌 개념 정리를 위한 가벼운 확인 문제입니다.',
        en: 'Low-stakes questions designed to reinforce key ideas.',
      },
      submit: { ko: '정답 확인 및 결과 저장', en: 'Check Answers & Save' },
      retry: { ko: '다시 풀기', en: 'Try Again' },
      scoreLabel: { ko: '확인 결과', en: 'Check Result' },
      correct: { ko: '정답입니다', en: 'Correct' },
      review: { ko: '복습 포인트', en: 'Review note' },
    },
    visualSim: {
      wm: {
        itemsLabel: { ko: '동시에 처리할 정보 개수', en: 'Simultaneous Items' },
        chunkingToggle: { ko: '청킹(묶음화) 전략 적용', en: 'Apply Chunking Strategy' },
        on: { ko: '적용됨', en: 'Enabled' },
        off: { ko: '미적용', en: 'Off' },
        slotsUsed: { ko: '사용 중인 작업기억 슬롯', en: 'Working Memory Slots Used' },
        stateCalm: { ko: '여유 상태', en: 'Manageable' },
        stateNear: { ko: '용량 근접', en: 'Near Capacity' },
        stateOver: { ko: '과부하 주의', en: 'Overloaded' },
        tip: {
          ko: '청킹을 켜면 낱개 항목들이 의미 단위로 묶여 인지 부담이 줄어드는 과정을 확인할 수 있습니다.',
          en: 'Toggle chunking to see individual facts group into meaningful units, reducing cognitive load.',
        },
        modelNote: {
          ko: '시뮬레이션 구분 안내: 이 모델은 5개 슬롯 기준과 청킹 비율(÷2.2 올림)을 이용한 개념적 시뮬레이션 결과이며, 실험으로 측정된 생체·임상 데이터(뇌파, 시선 추적 등)가 아닙니다.',
          en: 'Simulation vs. measured data: This visual uses a conceptual 5-slot buffer rule (chunking = ceil(items ÷ 2.2)) to illustrate cognitive load—it is NOT experimentally measured biometric or clinical data.',
        },
      },
      sr: {
        reviewLabel: { ko: '반복 복습 횟수', en: 'Spaced Review Count' },
        intervalLabel: { ko: '복습 간격 (일)', en: 'Interval (days)' },
        dayAxis: { ko: '학습 후 경과 일수', en: 'Days Since Learning' },
        retentionAxis: { ko: '예상 기억 유지율 (%)', en: 'Estimated Retention (%)' },
        noReview: { ko: '1회 학습 (복습 없음)', en: 'Single study' },
        withReview: { ko: '간격 반복 적용', en: 'Spaced review' },
        note: {
          ko: '교육용 개념 시뮬레이션 곡선이며, 개인별 실제 기억 수치는 학습 환경에 따라 달라집니다.',
          en: 'Illustrative educational curve showing the concept of spaced repetition; actual retention varies by learner.',
        },
      },
      ec: {
        depthLabel: { ko: '과제 분할 단계 수', en: 'Task Breakdown Steps' },
        startTask: { ko: '예시 과제: 10쪽 연구 보고서 작성', en: 'Sample Task: Write a 10-page research paper' },
        overwhelm: { ko: '단일 대형 과제 시 착수 부담', en: 'Initiation friction (unsplit)' },
        manageable: { ko: '분할 후 단계별 착수 부담', en: 'Per-step friction (chunked)' },
        stepsList: [
          { ko: '주제 질문 1문장 적기', en: 'Write 1 guiding research question' },
          { ko: '핵심 논문 2편 요약하기', en: 'Summarize 2 core references' },
          { ko: '서론·본론·결론 목차 잡기', en: 'Draft a 3-section outline' },
          { ko: '첫 문단 초안 5줄 작성', en: 'Draft a 5-line opening paragraph' },
          { ko: '시각 도표 1개 배치하기', en: 'Place 1 supporting diagram' },
          { ko: '본론 첫 소절 채우기', en: 'Complete the first body subsection' },
          { ko: '핵심 결론과 한계 정리', en: 'Summarize findings & limits' },
          { ko: '문장 다듬기 및 소리 내어 읽기', en: 'Revise & read draft aloud' },
        ],
      },
    },
  },
  analytics: {
    title: { ko: '학습 진행 및 분석', en: 'Learning Progress & Analytics' },
    subtitle: {
      ko: '최근 학습 리듬과 선호 모드를 확인하여 나에게 맞는 패턴을 찾아보세요.',
      en: 'Explore your study rhythm and modality engagement patterns from local activity.',
    },
    addDemoBtn: { ko: '샘플 세션 추가 (+15분)', en: 'Add Sample Session (+15 min)' },
    demoBanner: {
      ko: '이 화면의 수치는 초기 데모 기록과 사용자의 실제 로컬 학습 활동을 합산하여 브라우저에서만 표시됩니다.',
      en: 'Metrics combine sample prototype data with your live local sessions—calculated strictly in your browser.',
    },
    demoCountsLabel: {
      ko: '데이터 출처 구분',
      en: 'Record breakdown',
    },
    demoLabel: { ko: '초기 데모', en: 'Sample demo' },
    localLabel: { ko: '내 학습 활동', en: 'Your local activity' },
    weeklyTitle: { ko: '최근 7일 집중 학습 시간', en: 'Focused Study Minutes (Last 7 Days)' },
    targetLine: { ko: '일일 목표', en: 'Daily Goal' },
    modeDistTitle: { ko: '학습 모드별 참여 비중', en: 'Modality Engagement Share' },
    tableTitle: { ko: '모듈별 학습 현황', en: 'Module Mastery Overview' },
    headers: {
      module: { ko: '모듈명', en: 'Module' },
      status: { ko: '상태', en: 'Status' },
      modes: { ko: '완료 모드', en: 'Modes Explored' },
      score: { ko: '최고 퀴즈', en: 'Best Check' },
      minutes: { ko: '누적 시간', en: 'Minutes' },
    },
    checkInTitle: { ko: '최근 인지 부하 체크인 기록', en: 'Recent Comfort Check-Ins' },
    actionLabels: {
      kept: { ko: '현재 모드 유지', en: 'Kept current mode' },
      chunked: { ko: '분할 카드로 전환', en: 'Switched to chunked' },
      switched_audio: { ko: '청각 모드 제안', en: 'Suggested audio' },
      break_suggested: { ko: '짧은 휴식 권장', en: 'Recommended break' },
    },
    emptyCheckIns: {
      ko: '아직 체크인 기록이 없습니다. 적응형 학습실에서 컨디션을 기록해 보세요.',
      en: 'No check-ins recorded yet. Log your comfort level inside the Workspace.',
    },
  },
  settings: {
    title: { ko: '접근성 및 개인화 설정', en: 'Accessibility & Personalization' },
    subtitle: {
      ko: '모든 변경 사항은 앱 전체에 즉시 적용되며 이 기기의 브라우저에 자동 저장됩니다.',
      en: 'Changes apply immediately across all screens and persist locally in your browser.',
    },
    sections: {
      display: { ko: '화면 테마 및 언어', en: 'Language & Display Theme' },
      reading: { ko: '가독성 및 타이포그래피', en: 'Reading & Typography' },
      motion: { ko: '감각 및 집중 보조', en: 'Sensory & Focus Aids' },
      learning: { ko: '기본 학습 환경', en: 'Default Learning Environment' },
      privacy: { ko: '개인정보, 연구 안내 및 데이터 관리', en: 'Privacy, Ethics & Data Controls' },
    },
    languageLabel: { ko: '인터페이스 언어', en: 'Interface Language' },
    themeLabel: { ko: '색상 테마', en: 'Color Theme' },
    themes: {
      light: { ko: '소프트 라이트', en: 'Soft Daylight' },
      warm: { ko: '저자극 웜 페이퍼', en: 'Warm Paper' },
      dark: { ko: '고대비 다크', en: 'High-Contrast Dark' },
    },
    fontScaleLabel: { ko: '글자 크기 배율', en: 'Text Size Scale' },
    lineSpacingLabel: { ko: '줄 간격', en: 'Line Spacing' },
    lineSpacings: {
      compact: { ko: '좁게 (1.4)', en: 'Compact (1.4)' },
      standard: { ko: '표준 (1.55)', en: 'Standard (1.55)' },
      relaxed: { ko: '여유롭게 (1.65)', en: 'Relaxed (1.65)' },
      wide: { ko: '넓게 (1.85)', en: 'Wide (1.85)' },
    },
    letterSpacingLabel: { ko: '자간', en: 'Letter Spacing' },
    letterSpacings: {
      normal: { ko: '기본', en: 'Standard' },
      spacious: { ko: '넓게', en: 'Spacious' },
    },
    reducedMotionLabel: { ko: '모션 및 전환 효과 최소화', en: 'Reduce motion & transitions' },
    readingGuideLabel: { ko: '마우스 추적 읽기 가이드라인 표시', en: 'Enable pointer reading ruler guide' },
    previewSample: {
      ko: '가독성 미리보기: NeuroBridge는 각 학습자의 시지각 편안함과 집중 호흡을 존중하는 적응형 학습 인터페이스입니다.',
      en: 'Readability preview: NeuroBridge adapts typography, spacing, and contrast to support comfortable sustained reading.',
    },
    exportDataBtn: { ko: '내 학습 데이터 내보내기 (JSON)', en: 'Export My Data (JSON)' },
    rerunOnboardingBtn: { ko: '온보딩 다시 진행', en: 'Re-run Onboarding' },
    resetAllBtn: { ko: '모든 로컬 데이터 초기화', en: 'Reset All Local Data' },
    resetConfirmTitle: { ko: '정말 초기화할까요?', en: 'Reset all local data?' },
    resetConfirmDesc: {
      ko: '저장된 프로필, 메모, 학습 기록이 모두 삭제되고 기본 데모 상태로 복원됩니다.',
      en: 'Your profile, notes, and logged sessions will be cleared and restored to default demo data.',
    },
    resetConfirmYes: { ko: '예, 초기화', en: 'Yes, Reset' },
    savedNotice: { ko: '설정이 자동 저장되었습니다.', en: 'Preferences saved automatically.' },
  },
};

export function t(entry: { ko: string; en: string }, lang: Language): string {
  return entry[lang];
}
