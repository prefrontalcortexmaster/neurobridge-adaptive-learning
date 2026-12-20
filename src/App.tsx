import React, { useEffect, useState } from 'react';
import {
  AccessibilitySettings,
  AppState,
  CognitiveLoadLevel,
  Language,
  LearnerPreferences,
  LessonMode,
  ScreenId,
  StudyTrack,
} from './types';
import {
  clearAppState,
  loadAppState,
  saveAppState,
  saveLanguagePreference,
} from './lib/storage';
import { AppShell } from './components/AppShell';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { WorkspaceScreen } from './screens/WorkspaceScreen';
import { LessonsScreen } from './screens/LessonsScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const LINE_HEIGHT_MAP = {
  compact: '1.4',
  standard: '1.55',
  relaxed: '1.65',
  wide: '1.85',
} as const;

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [focusMode, setFocusMode] = useState(false);

  // Persist entire state to localStorage on change
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Apply language, theme, typography scale, spacing & reduced motion to document root
  useEffect(() => {
    const root = document.documentElement;
    const { theme, fontScale, lineSpacing, letterSpacing, reducedMotion } = state.accessibility;

    root.lang = state.language;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('theme-warm', theme === 'warm');
    root.classList.toggle('reduce-motion', reducedMotion);

    root.style.setProperty('--nb-font-scale', String(fontScale));
    root.style.setProperty('--nb-line-height', LINE_HEIGHT_MAP[lineSpacing]);
    root.style.setProperty('--nb-letter-spacing', letterSpacing === 'spacious' ? '0.025em' : '0em');
  }, [state.language, state.accessibility]);

  const handleLanguageChange = (lang: Language) => {
    saveLanguagePreference(lang);
    setState((prev) => {
      const isDefaultGuestName =
        prev.profile.isGuest && (prev.profile.name === '김하은' || prev.profile.name === 'Haeun Kim');
      return {
        ...prev,
        language: lang,
        profile: isDefaultGuestName
          ? { ...prev.profile, name: lang === 'ko' ? '김하은' : 'Haeun Kim' }
          : prev.profile,
      };
    });
  };

  const handleNavigate = (screen: ScreenId, moduleId?: string, mode?: LessonMode) => {
    if (screen !== 'workspace') setFocusMode(false);
    setState((prev) => ({
      ...prev,
      activeScreen: screen,
      activeModuleId: moduleId ?? prev.activeModuleId,
      activeLessonMode: mode ?? prev.activeLessonMode,
    }));
    window.scrollTo({ top: 0, behavior: state.accessibility.reducedMotion ? 'auto' : 'smooth' });
  };

  const handleWelcomeEnter = (
    payload: { name: string; email: string; studyTrack: StudyTrack; isGuest: boolean },
    targetScreen: ScreenId
  ) => {
    setState((prev) => ({
      ...prev,
      activeScreen: targetScreen,
      profile: {
        ...prev.profile,
        ...payload,
        consentAcceptedAt: new Date().toISOString(),
      },
    }));
    window.scrollTo({ top: 0 });
  };

  const handleUpdatePreferences = (patch: Partial<LearnerPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
      activeLessonMode: patch.primaryMode ?? prev.activeLessonMode,
    }));
  };

  const handleUpdateAccessibility = (patch: Partial<AccessibilitySettings>) => {
    setState((prev) => ({
      ...prev,
      accessibility: { ...prev.accessibility, ...patch },
    }));
  };

  const handleCompleteOnboarding = (prefs: LearnerPreferences, acc: AccessibilitySettings) => {
    setState((prev) => ({
      ...prev,
      preferences: prefs,
      accessibility: acc,
      activeLessonMode: prefs.primaryMode,
      activeScreen: 'dashboard',
      profile: {
        ...prev.profile,
        onboardingCompleted: true,
        consentAcceptedAt: prev.profile.consentAcceptedAt ?? new Date().toISOString(),
      },
    }));
    window.scrollTo({ top: 0 });
  };

  const handleModeExplored = (moduleId: string, mode: LessonMode) => {
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => {
      const existing = prev.progress[moduleId] ?? {
        moduleId,
        completedModes: [],
        bestQuizScore: null,
        attempts: 0,
        lastStudiedAt: null,
        completed: false,
        notes: '',
      };
      const modesSet = new Set<LessonMode>([...existing.completedModes, mode]);
      const completedModes = Array.from(modesSet);
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [moduleId]: {
            ...existing,
            completedModes,
            lastStudiedAt: today,
            completed: existing.completed || (completedModes.length >= 2 && (existing.bestQuizScore ?? 0) >= 60),
          },
        },
      };
    });
  };

  const handleQuizComplete = (moduleId: string, scorePercent: number) => {
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => {
      const existing = prev.progress[moduleId] ?? {
        moduleId,
        completedModes: [],
        bestQuizScore: null,
        attempts: 0,
        lastStudiedAt: null,
        completed: false,
        notes: '',
      };
      const best = existing.bestQuizScore === null ? scorePercent : Math.max(existing.bestQuizScore, scorePercent);
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [moduleId]: {
            ...existing,
            bestQuizScore: best,
            attempts: existing.attempts + 1,
            lastStudiedAt: today,
            completed: best >= 67 || existing.completed,
          },
        },
        sessions: [
          ...prev.sessions,
          {
            id: `quiz-${Date.now()}`,
            date: today,
            moduleId,
            mode: prev.activeLessonMode,
            durationMinutes: 5,
            quizScore: scorePercent,
            isDemo: false,
          },
        ],
      };
    });
  };

  const handleSaveNotes = (moduleId: string, notes: string) => {
    setState((prev) => {
      const existing = prev.progress[moduleId] ?? {
        moduleId,
        completedModes: [],
        bestQuizScore: null,
        attempts: 0,
        lastStudiedAt: null,
        completed: false,
        notes: '',
      };
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [moduleId]: { ...existing, notes },
        },
      };
    });
  };

  const handleLogSession = (moduleId: string, mode: LessonMode, durationMinutes: number) => {
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => ({
      ...prev,
      sessions: [
        ...prev.sessions,
        {
          id: `session-${Date.now()}`,
          date: today,
          moduleId,
          mode,
          durationMinutes,
          isDemo: false,
        },
      ],
    }));
  };

  const handleRecordCheckIn = (
    moduleId: string,
    load: CognitiveLoadLevel,
    actionTaken: 'kept' | 'chunked' | 'switched_audio' | 'break_suggested'
  ) => {
    setState((prev) => ({
      ...prev,
      checkIns: [
        {
          id: `checkin-${Date.now()}`,
          timestamp: new Date().toISOString(),
          moduleId,
          load,
          actionTaken,
        },
        ...prev.checkIns,
      ],
    }));
  };

  const handleAddSampleSession = () => {
    const today = new Date().toISOString().split('T')[0];
    const modes: LessonMode[] = ['visual', 'written', 'audio'];
    const randomMode = modes[state.sessions.length % modes.length];
    const moduleIds = ['working-memory', 'neuroplasticity-spacing', 'executive-chunking'];
    const targetModule = moduleIds[state.sessions.length % moduleIds.length];
    setState((prev) => ({
      ...prev,
      sessions: [
        ...prev.sessions,
        {
          id: `sample-${Date.now()}`,
          date: today,
          moduleId: targetModule,
          mode: randomMode,
          durationMinutes: 15,
          isDemo: true,
        },
      ],
    }));
  };

  const handleResetAll = () => {
    const fresh = clearAppState(state.language);
    setFocusMode(false);
    setState(fresh);
  };

  // Screen 1 (Welcome) renders outside the dashboard sidebar shell
  if (state.activeScreen === 'welcome') {
    return (
      <WelcomeScreen
        state={state}
        onLanguageChange={handleLanguageChange}
        onEnter={handleWelcomeEnter}
      />
    );
  }

  return (
    <AppShell
      state={state}
      focusMode={focusMode && state.activeScreen === 'workspace'}
      onToggleFocusMode={() => setFocusMode((v) => !v)}
      onNavigate={(screen) => handleNavigate(screen)}
      onLanguageChange={handleLanguageChange}
    >
      {state.activeScreen === 'onboarding' && (
        <OnboardingScreen
          state={state}
          onUpdatePreferences={handleUpdatePreferences}
          onUpdateAccessibility={handleUpdateAccessibility}
          onComplete={handleCompleteOnboarding}
        />
      )}

      {state.activeScreen === 'dashboard' && (
        <DashboardScreen state={state} onNavigate={handleNavigate} />
      )}

      {state.activeScreen === 'workspace' && (
        <WorkspaceScreen
          state={state}
          focusMode={focusMode}
          onToggleFocusMode={() => setFocusMode((v) => !v)}
          onSelectModule={(moduleId) => setState((prev) => ({ ...prev, activeModuleId: moduleId }))}
          onModeChange={(mode) => setState((prev) => ({ ...prev, activeLessonMode: mode }))}
          onModeExplored={handleModeExplored}
          onQuizComplete={handleQuizComplete}
          onSaveNotes={handleSaveNotes}
          onLogSession={handleLogSession}
          onRecordCheckIn={handleRecordCheckIn}
        />
      )}

      {state.activeScreen === 'lessons' && (
        <LessonsScreen
          state={state}
          onSelectModule={(moduleId) => setState((prev) => ({ ...prev, activeModuleId: moduleId }))}
          onModeChange={(mode) => setState((prev) => ({ ...prev, activeLessonMode: mode }))}
          onModeExplored={handleModeExplored}
          onQuizComplete={handleQuizComplete}
        />
      )}

      {state.activeScreen === 'analytics' && (
        <AnalyticsScreen state={state} onAddSampleSession={handleAddSampleSession} />
      )}

      {state.activeScreen === 'settings' && (
        <SettingsScreen
          state={state}
          onLanguageChange={handleLanguageChange}
          onUpdateAccessibility={handleUpdateAccessibility}
          onUpdatePreferences={handleUpdatePreferences}
          onRerunOnboarding={() => handleNavigate('onboarding')}
          onResetAll={handleResetAll}
        />
      )}
    </AppShell>
  );
}
