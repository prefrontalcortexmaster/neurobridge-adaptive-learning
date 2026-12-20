import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Save,
} from 'lucide-react';
import {
  AppState,
  CognitiveLoadLevel,
  LessonMode,
  TextDensity,
} from '../types';
import { UI_COPY, t } from '../i18n/translations';
import { LESSON_MODULES } from '../data/lessons';
import { LessonStage } from '../components/LessonStage';

interface WorkspaceScreenProps {
  state: AppState;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onSelectModule: (moduleId: string) => void;
  onModeChange: (mode: LessonMode) => void;
  onModeExplored: (moduleId: string, mode: LessonMode) => void;
  onQuizComplete: (moduleId: string, scorePercent: number) => void;
  onSaveNotes: (moduleId: string, notes: string) => void;
  onLogSession: (moduleId: string, mode: LessonMode, durationMinutes: number) => void;
  onRecordCheckIn: (
    moduleId: string,
    load: CognitiveLoadLevel,
    actionTaken: 'kept' | 'chunked' | 'switched_audio' | 'break_suggested'
  ) => void;
}

export function WorkspaceScreen({
  state,
  focusMode,
  onToggleFocusMode,
  onSelectModule,
  onModeChange,
  onModeExplored,
  onQuizComplete,
  onSaveNotes,
  onLogSession,
  onRecordCheckIn,
}: WorkspaceScreenProps) {
  const { language, activeModuleId, activeLessonMode, preferences, progress } = state;
  const activeModule = LESSON_MODULES.find((m) => m.id === activeModuleId) ?? LESSON_MODULES[0];
  const moduleProgress = progress[activeModule.id];

  // Timer state synced with onboarding session length
  const defaultSeconds = Number(preferences.sessionLength) * 60;
  const [secondsLeft, setSecondsLeft] = useState(defaultSeconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [isBreakMode, setIsBreakMode] = useState(false);
  const [density, setDensity] = useState<TextDensity>(preferences.chunkingPreference);
  const [currentLoad, setCurrentLoad] = useState<CognitiveLoadLevel | null>(null);
  const [sessionToast, setSessionToast] = useState(false);

  useEffect(() => {
    setSecondsLeft(isBreakMode ? 120 : Number(preferences.sessionLength) * 60);
    setTimerRunning(false);
  }, [preferences.sessionLength, isBreakMode]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          if (!isBreakMode) {
            onLogSession(activeModule.id, activeLessonMode, Number(preferences.sessionLength));
            setSessionToast(true);
            window.setTimeout(() => setSessionToast(false), 3500);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, isBreakMode, activeModule.id, activeLessonMode, preferences.sessionLength, onLogSession]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleCheckIn = (load: CognitiveLoadLevel) => {
    setCurrentLoad(load);
    if (load === 'calm') {
      onRecordCheckIn(activeModule.id, load, 'kept');
    } else if (load === 'moderate') {
      setDensity('chunked');
      onRecordCheckIn(activeModule.id, load, 'chunked');
    } else {
      setDensity('summary');
      onRecordCheckIn(activeModule.id, load, 'break_suggested');
    }
  };

  const handleLogNow = () => {
    const elapsedMinutes = Math.max(
      5,
      Math.round((Number(preferences.sessionLength) * 60 - secondsLeft) / 60) || 10
    );
    onLogSession(activeModule.id, activeLessonMode, elapsedMinutes);
    setSessionToast(true);
    window.setTimeout(() => setSessionToast(false), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Contextual Workspace Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--nb-border)]">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--nb-ink-muted)]">
            {t(UI_COPY.workspace.title, language)}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="ws-module-select" className="sr-only">
              {t(UI_COPY.workspace.selectModule, language)}
            </label>
            <select
              id="ws-module-select"
              value={activeModule.id}
              onChange={(e) => onSelectModule(e.target.value)}
              className="text-xl sm:text-2xl font-bold tracking-tight bg-transparent text-[var(--nb-ink)] pr-4 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nb-focus)] rounded cursor-pointer"
            >
              {LESSON_MODULES.map((m) => (
                <option key={m.id} value={m.id} className="text-base bg-[var(--nb-surface)] text-[var(--nb-ink)]">
                  0{m.order}. {t(m.title, language)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Session Timer & Focus Mode */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-surface)]">
            <span className="text-xs text-[var(--nb-ink-muted)] whitespace-nowrap">
              {isBreakMode ? (language === 'ko' ? '휴식' : 'Break') : t(UI_COPY.workspace.timerLabel, language)}
            </span>
            <span className="font-mono-data text-sm font-semibold text-[var(--nb-ink)] w-12 text-center">
              {mins}:{secs}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              aria-label={timerRunning ? t(UI_COPY.workspace.pauseTimer, language) : t(UI_COPY.workspace.startTimer, language)}
              className="p-1.5 rounded hover:bg-[var(--nb-surface-muted)] text-[var(--nb-accent)]"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setIsBreakMode(false);
                setSecondsLeft(Number(preferences.sessionLength) * 60);
              }}
              aria-label={t(UI_COPY.workspace.resetTimer, language)}
              className="p-1.5 rounded hover:bg-[var(--nb-surface-muted)] text-[var(--nb-ink-muted)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleLogNow}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-surface)] hover:bg-[var(--nb-surface-muted)] text-xs font-medium text-[var(--nb-ink)] whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{t(UI_COPY.workspace.logSessionBtn, language)}</span>
          </button>

          <button
            type="button"
            onClick={onToggleFocusMode}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--nb-accent-soft)] text-[var(--nb-accent)] text-xs font-medium hover:opacity-90 whitespace-nowrap"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{focusMode ? t(UI_COPY.common.exitFocusMode, language) : t(UI_COPY.common.focusMode, language)}</span>
          </button>
        </div>
      </div>

      {/* Break Complete Alert */}
      {secondsLeft === 0 && !isBreakMode && (
        <div className="p-4 rounded-xl border border-[var(--nb-positive)] bg-[var(--nb-positive-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.workspace.breakPromptTitle, language)}
            </p>
            <p className="text-xs text-[var(--nb-ink-secondary)]">
              {t(UI_COPY.workspace.breakPromptDesc, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsBreakMode(true);
              setSecondsLeft(120);
              setTimerRunning(true);
            }}
            className="px-4 py-2 rounded-lg bg-[var(--nb-positive)] text-white text-xs font-medium whitespace-nowrap shrink-0"
          >
            {t(UI_COPY.workspace.startBreakBtn, language)}
          </button>
        </div>
      )}

      {/* Session Saved Confirmation Toast */}
      {sessionToast && (
        <div role="status" className="p-3 rounded-lg border border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-xs font-medium text-[var(--nb-accent)] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{t(UI_COPY.workspace.sessionLoggedToast, language)}</span>
        </div>
      )}

      {/* Adaptive Cognitive Load Check-In Strip */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h2 className="text-sm font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.workspace.checkInTitle, language)}
            </h2>
            <p className="text-xs text-[var(--nb-ink-muted)]">
              {t(UI_COPY.workspace.checkInDesc, language)}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {(['calm', 'moderate', 'high'] as CognitiveLoadLevel[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => handleCheckIn(level)}
                aria-pressed={currentLoad === level}
                className={`px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap ${
                  currentLoad === level
                    ? 'border-[var(--nb-accent)] bg-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                    : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)] hover:text-[var(--nb-ink)]'
                }`}
              >
                {t(UI_COPY.workspace.loadLevels[level], language)}
              </button>
            ))}
          </div>
        </div>

        {currentLoad && (
          <div className="pt-3 border-t border-[var(--nb-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--nb-ink-secondary)]">
            <span>{t(UI_COPY.workspace.adaptiveResponses[currentLoad], language)}</span>
            {currentLoad === 'high' && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onModeChange('audio')}
                  className="px-3 py-1.5 rounded-md border border-[var(--nb-border)] bg-[var(--nb-canvas)] font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)]"
                >
                  {t(UI_COPY.workspace.switchAudioBtn, language)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsBreakMode(true);
                    setSecondsLeft(120);
                    setTimerRunning(true);
                  }}
                  className="px-3 py-1.5 rounded-md bg-[var(--nb-accent)] text-[var(--nb-accent-ink)] font-medium"
                >
                  {t(UI_COPY.workspace.startBreakBtn, language)}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Embedded Multi-Mode Lesson Stage */}
      <LessonStage
        module={activeModule}
        language={language}
        mode={activeLessonMode}
        density={density}
        moduleProgress={moduleProgress}
        onModeChange={onModeChange}
        onDensityChange={setDensity}
        onModeExplored={onModeExplored}
        onQuizComplete={onQuizComplete}
      />

      {/* Persistent Study Notes Scratchpad */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-2.5">
        <label htmlFor="ws-notes" className="block text-sm font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.workspace.notesTitle, language)}
        </label>
        <textarea
          id="ws-notes"
          rows={4}
          value={moduleProgress?.notes ?? ''}
          onChange={(e) => onSaveNotes(activeModule.id, e.target.value)}
          placeholder={t(UI_COPY.workspace.notesPlaceholder, language)}
          className="w-full rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] p-3.5 text-sm text-[var(--nb-ink)] placeholder:text-[var(--nb-ink-muted)] focus:border-[var(--nb-accent)] focus:outline-none leading-relaxed"
        />
      </section>
    </div>
  );
}
