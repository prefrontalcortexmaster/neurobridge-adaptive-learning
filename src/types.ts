export type Language = 'ko' | 'en';

export type ScreenId =
  | 'welcome'
  | 'onboarding'
  | 'dashboard'
  | 'workspace'
  | 'lessons'
  | 'analytics'
  | 'settings';

export type LessonMode = 'visual' | 'written' | 'audio';

export type ThemeMode = 'light' | 'warm' | 'dark';

export type LineSpacingMode = 'compact' | 'standard' | 'relaxed' | 'wide';

export type LetterSpacingMode = 'normal' | 'spacious';

export type TextDensity = 'full' | 'chunked' | 'summary';

export type CognitiveLoadLevel = 'calm' | 'moderate' | 'high';

export type StudyTrack =
  | 'neuroscience'
  | 'data_literacy'
  | 'academic_writing'
  | 'systems_thinking';

export type PacingPreference = '10' | '15' | '25' | '40';

export type NoiseSensitivity = 'quiet' | 'gentle' | 'flexible';

export interface AccessibilitySettings {
  theme: ThemeMode;
  fontScale: number; // 0.9 to 1.3
  lineSpacing: LineSpacingMode;
  letterSpacing: LetterSpacingMode;
  reducedMotion: boolean;
  readingGuide: boolean;
}

export interface LearnerPreferences {
  preferredModes: LessonMode[];
  primaryMode: LessonMode;
  chunkingPreference: TextDensity;
  sessionLength: PacingPreference; // minutes
  breakReminders: boolean;
  microGoals: boolean;
  noiseSensitivity: NoiseSensitivity;
  goals: StudyTrack[];
  dailyTargetMinutes: number;
}

export interface UserProfile {
  name: string;
  email: string;
  studyTrack: StudyTrack;
  isGuest: boolean;
  consentAcceptedAt: string | null;
  onboardingCompleted: boolean;
}

export interface SessionLog {
  id: string;
  date: string; // YYYY-MM-DD
  moduleId: string;
  mode: LessonMode;
  durationMinutes: number;
  quizScore?: number; // percentage 0-100
  isDemo?: boolean;
}

export interface CheckInLog {
  id: string;
  timestamp: string;
  moduleId: string;
  load: CognitiveLoadLevel;
  actionTaken: 'kept' | 'chunked' | 'switched_audio' | 'break_suggested';
}

export interface ModuleProgress {
  moduleId: string;
  completedModes: LessonMode[];
  bestQuizScore: number | null;
  attempts: number;
  lastStudiedAt: string | null;
  completed: boolean;
  notes: string;
}

export interface AppState {
  language: Language;
  activeScreen: ScreenId;
  activeModuleId: string;
  activeLessonMode: LessonMode;
  profile: UserProfile;
  preferences: LearnerPreferences;
  accessibility: AccessibilitySettings;
  progress: Record<string, ModuleProgress>;
  sessions: SessionLog[];
  checkIns: CheckInLog[];
}

export interface LocalizedText {
  ko: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GlossaryItem {
  term: LocalizedText;
  definition: LocalizedText;
}

export interface LessonModule {
  id: string;
  order: number;
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  estimatedMinutes: number;
  difficulty: LocalizedText;
  relatedTracks: StudyTrack[];
  learningObjectives: LocalizedText[];
  visualConfig: {
    type: 'working_memory' | 'spaced_repetition' | 'task_chunking';
    caption: LocalizedText;
    interactionHint: LocalizedText;
  };
  written: {
    fullParagraphs: LocalizedText[];
    chunkedSteps: { title: LocalizedText; body: LocalizedText }[];
    summaryBullets: LocalizedText[];
    glossary: GlossaryItem[];
  };
  audio: {
    intro: LocalizedText;
    sentences: LocalizedText[];
  };
  quiz: QuizQuestion[];
}

export interface Recommendation {
  id: string;
  title: LocalizedText;
  rationale: LocalizedText;
  targetScreen: ScreenId;
  targetModuleId?: string;
  targetMode?: LessonMode;
  priorityLabel: LocalizedText;
}
