import React, { useState } from 'react';
import { AppState, LessonMode, TextDensity } from '../types';
import { UI_COPY, t } from '../i18n/translations';
import { LESSON_MODULES } from '../data/lessons';
import { LessonStage } from '../components/LessonStage';

interface LessonsScreenProps {
  state: AppState;
  onSelectModule: (moduleId: string) => void;
  onModeChange: (mode: LessonMode) => void;
  onModeExplored: (moduleId: string, mode: LessonMode) => void;
  onQuizComplete: (moduleId: string, scorePercent: number) => void;
}

export function LessonsScreen({
  state,
  onSelectModule,
  onModeChange,
  onModeExplored,
  onQuizComplete,
}: LessonsScreenProps) {
  const { language, activeModuleId, activeLessonMode, preferences, progress } = state;
  const [density, setDensity] = useState<TextDensity>(preferences.chunkingPreference);

  const activeModule = LESSON_MODULES.find((m) => m.id === activeModuleId) ?? LESSON_MODULES[0];

  return (
    <div className="space-y-7">
      <div className="space-y-1.5">
        <h1 className="nb-headline text-2xl sm:text-3xl font-bold tracking-tight text-[var(--nb-ink)]">
          {t(UI_COPY.lessons.title, language)}
        </h1>
        <p className="text-sm sm:text-base text-[var(--nb-ink-secondary)] max-w-2xl">
          {t(UI_COPY.lessons.subtitle, language)}
        </p>
      </div>

      {/* Module Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist" aria-label={language === 'ko' ? '모듈 선택' : 'Select module'}>
        {LESSON_MODULES.map((mod) => {
          const isCurrent = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => onSelectModule(mod.id)}
              className={`p-4 rounded-xl border text-left space-y-1 transition-colors ${
                isCurrent
                  ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)]'
                  : 'border-[var(--nb-border)] bg-[var(--nb-surface)] hover:bg-[var(--nb-surface-muted)]'
              }`}
            >
              <span className="font-mono-data text-xs text-[var(--nb-ink-muted)]">
                0{mod.order} · {mod.estimatedMinutes} {t(UI_COPY.common.minutes, language)}
              </span>
              <h2 className="text-sm font-semibold text-[var(--nb-ink)]">
                {t(mod.title, language)}
              </h2>
            </button>
          );
        })}
      </div>

      {/* Learning Objectives Strip */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-2">
        <h3 className="text-xs font-semibold text-[var(--nb-ink-muted)]">
          {t(UI_COPY.lessons.objectivesTitle, language)}
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm text-[var(--nb-ink-secondary)]">
          {activeModule.learningObjectives.map((obj, idx) => (
            <li key={idx} className="leading-relaxed">
              <span className="font-mono-data text-[var(--nb-accent)] mr-1.5">0{idx + 1}.</span>
              {t(obj, language)}
            </li>
          ))}
        </ul>
      </section>

      {/* Main Visual / Written / Audio Interactive Stage */}
      <LessonStage
        module={activeModule}
        language={language}
        mode={activeLessonMode}
        density={density}
        moduleProgress={progress[activeModule.id]}
        onModeChange={onModeChange}
        onDensityChange={setDensity}
        onModeExplored={onModeExplored}
        onQuizComplete={onQuizComplete}
      />
    </div>
  );
}
