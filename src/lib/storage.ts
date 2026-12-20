import {
  AppState,
  Language,
  Recommendation,
} from '../types';

export const STORAGE_KEY = 'neurobridge_prototype_state_v1';
export const LANG_STORAGE_KEY = 'neurobridge_lang';

const getRecentDateString = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

export function createInitialState(initialLang: Language = 'ko'): AppState {
  return {
    language: initialLang,
    activeScreen: 'welcome',
    activeModuleId: 'working-memory',
    activeLessonMode: 'visual',
    profile: {
      name: initialLang === 'ko' ? '김하은' : 'Haeun Kim',
      email: 'student.demo@neurobridge.edu',
      studyTrack: 'neuroscience',
      isGuest: true,
      consentAcceptedAt: null,
      onboardingCompleted: false,
    },
    preferences: {
      preferredModes: ['visual', 'written'],
      primaryMode: 'visual',
      chunkingPreference: 'chunked',
      sessionLength: '15',
      breakReminders: true,
      microGoals: true,
      noiseSensitivity: 'quiet',
      goals: ['neuroscience', 'academic_writing'],
      dailyTargetMinutes: 30,
    },
    accessibility: {
      theme: 'light',
      fontScale: 1,
      lineSpacing: 'relaxed',
      letterSpacing: 'normal',
      reducedMotion: false,
      readingGuide: false,
    },
    progress: {
      'working-memory': {
        moduleId: 'working-memory',
        completedModes: ['visual'],
        bestQuizScore: 67,
        attempts: 1,
        lastStudiedAt: getRecentDateString(1),
        completed: false,
        notes: '',
      },
      'neuroplasticity-spacing': {
        moduleId: 'neuroplasticity-spacing',
        completedModes: ['written', 'audio'],
        bestQuizScore: 100,
        attempts: 1,
        lastStudiedAt: getRecentDateString(2),
        completed: true,
        notes: '',
      },
      'executive-chunking': {
        moduleId: 'executive-chunking',
        completedModes: [],
        bestQuizScore: null,
        attempts: 0,
        lastStudiedAt: null,
        completed: false,
        notes: '',
      },
    },
    sessions: [
      {
        id: 'demo-s1',
        date: getRecentDateString(6),
        moduleId: 'neuroplasticity-spacing',
        mode: 'written',
        durationMinutes: 18,
        isDemo: true,
      },
      {
        id: 'demo-s2',
        date: getRecentDateString(5),
        moduleId: 'neuroplasticity-spacing',
        mode: 'audio',
        durationMinutes: 14,
        quizScore: 100,
        isDemo: true,
      },
      {
        id: 'demo-s3',
        date: getRecentDateString(4),
        moduleId: 'working-memory',
        mode: 'visual',
        durationMinutes: 22,
        isDemo: true,
      },
      {
        id: 'demo-s4',
        date: getRecentDateString(3),
        moduleId: 'working-memory',
        mode: 'written',
        durationMinutes: 15,
        isDemo: true,
      },
      {
        id: 'demo-s5',
        date: getRecentDateString(2),
        moduleId: 'executive-chunking',
        mode: 'audio',
        durationMinutes: 12,
        isDemo: true,
      },
      {
        id: 'demo-s6',
        date: getRecentDateString(1),
        moduleId: 'working-memory',
        mode: 'visual',
        durationMinutes: 25,
        quizScore: 67,
        isDemo: true,
      },
      {
        id: 'demo-s7',
        date: getRecentDateString(0),
        moduleId: 'executive-chunking',
        mode: 'visual',
        durationMinutes: 16,
        isDemo: true,
      },
    ],
    checkIns: [
      {
        id: 'demo-c1',
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
        moduleId: 'neuroplasticity-spacing',
        load: 'calm',
        actionTaken: 'kept',
      },
      {
        id: 'demo-c2',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        moduleId: 'working-memory',
        load: 'moderate',
        actionTaken: 'chunked',
      },
      {
        id: 'demo-c3',
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        moduleId: 'working-memory',
        load: 'high',
        actionTaken: 'break_suggested',
      },
    ],
  };
}

export function loadLanguagePreference(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ko') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  // Requirement: First-time visitors MUST see Korean regardless of browser language.
  return 'ko';
}

export function saveLanguagePreference(lang: Language): void {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export function loadAppState(): AppState {
  const lang = loadLanguagePreference();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      const fallback = createInitialState(lang);
      return {
        ...fallback,
        ...parsed,
        language: lang,
        profile: { ...fallback.profile, ...(parsed.profile ?? {}) },
        preferences: { ...fallback.preferences, ...(parsed.preferences ?? {}) },
        accessibility: { ...fallback.accessibility, ...(parsed.accessibility ?? {}) },
        progress: parsed.progress ?? fallback.progress,
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : fallback.sessions,
        checkIns: Array.isArray(parsed.checkIns) ? parsed.checkIns : fallback.checkIns,
      };
    }
  } catch {
    // Fall back to default state on parse errors
  }
  return createInitialState(lang);
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(LANG_STORAGE_KEY, state.language);
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAppState(preserveLanguage: Language = 'ko'): AppState {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(LANG_STORAGE_KEY, preserveLanguage);
  } catch {
    // Ignore storage access errors
  }
  return createInitialState(preserveLanguage);
}

/**
 * Transparent rule-based recommendation generator for the prototype.
 * Explicitly NOT a medical or clinically validated engine.
 */
export function buildRecommendations(state: AppState): Recommendation[] {
  const { preferences, progress } = state;
  const recs: Recommendation[] = [];

  const modeLabelMap = {
    visual: { ko: '시각 중심 모드', en: 'Visual Mode' },
    written: { ko: '텍스트 중심 모드', en: 'Written Mode' },
    audio: { ko: '청각 지원 모드', en: 'Audio-Friendly Mode' },
  };

  const primary = preferences.primaryMode;

  // 1. Recommend next incomplete module starting in user's preferred modality
  if (!progress['working-memory']?.completed) {
    recs.push({
      id: 'rec-wm',
      title: {
        ko: '작업기억과 인지 부하 이해하기',
        en: 'Explore Working Memory & Cognitive Load',
      },
      rationale: {
        ko: `온보딩에서 선택하신 '${modeLabelMap[primary].ko}'를 기본으로 구성했으며, ${preferences.sessionLength}분 집중 세션에 맞춰 분할되어 있습니다.`,
        en: `Configured in your preferred ${modeLabelMap[primary].en} and paced for a ${preferences.sessionLength}-minute focus block.`,
      },
      targetScreen: 'workspace',
      targetModuleId: 'working-memory',
      targetMode: primary,
      priorityLabel: { ko: '추천 1순위', en: 'Top Match' },
    });
  } else if (!progress['executive-chunking']?.completed) {
    recs.push({
      id: 'rec-ec',
      title: {
        ko: '실행 기능과 과제 분할 전략 시작',
        en: 'Start Executive Function & Task Chunking',
      },
      rationale: {
        ko: `작업기억 학습을 완료하셨습니다. 다음 단계로 ${modeLabelMap[primary].ko}에서 과제 분할 시뮬레이션을 추천합니다.`,
        en: `You have completed Working Memory. Continue with interactive chunking in ${modeLabelMap[primary].en}.`,
      },
      targetScreen: 'workspace',
      targetModuleId: 'executive-chunking',
      targetMode: primary,
      priorityLabel: { ko: '다음 학습', en: 'Up Next' },
    });
  }

  // 2. Chunking or Audio cross-modal recommendation
  if (preferences.chunkingPreference === 'chunked' || preferences.chunkingPreference === 'summary') {
    recs.push({
      id: 'rec-chunk',
      title: {
        ko: '단계별 요약 텍스트로 복습하기',
        en: 'Review with Chunked Step Cards',
      },
      rationale: {
        ko: '긴 줄글 대신 짧은 단위로 읽기 선호를 반영하여 핵심 개념 카드 모드로 안내합니다.',
        en: 'Based on your preference for shorter reading units, this opens key concept chunks instead of dense paragraphs.',
      },
      targetScreen: 'lessons',
      targetModuleId: 'executive-chunking',
      targetMode: 'written',
      priorityLabel: { ko: '인지 부하 완화', en: 'Lower Load' },
    });
  } else {
    recs.push({
      id: 'rec-audio',
      title: {
        ko: '청각 내레이션 모드로 개념 확장',
        en: 'Reinforce Concepts via Audio Mode',
      },
      rationale: {
        ko: '시각·텍스트 학습 후 음성 낭독을 병행하면 이중 부호화를 연습하는 데 도움이 될 수 있습니다.',
        en: 'Pairing text study with paced audio playback offers an alternative sensory channel for review.',
      },
      targetScreen: 'lessons',
      targetModuleId: 'neuroplasticity-spacing',
      targetMode: 'audio',
      priorityLabel: { ko: '멀티모달 연습', en: 'Multimodal' },
    });
  }

  // 3. Sensory / pacing recommendation
  if (preferences.breakReminders || preferences.noiseSensitivity === 'quiet') {
    recs.push({
      id: 'rec-settings',
      title: {
        ko: '맞춤 집중 환경 및 휴식 주기 점검',
        en: 'Fine-Tune Reading & Break Preferences',
      },
      rationale: {
        ko: `${preferences.sessionLength}분 단위 타이머와 읽기 가이드 설정이 현재 활성화되어 있습니다. 언제든 조정할 수 있습니다.`,
        en: `Your ${preferences.sessionLength}-minute timer and reading comfort options are ready to customize at any time.`,
      },
      targetScreen: 'settings',
      priorityLabel: { ko: '환경 개인화', en: 'Comfort' },
    });
  }

  return recs;
}
