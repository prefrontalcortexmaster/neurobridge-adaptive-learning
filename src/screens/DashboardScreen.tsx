import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock } from 'lucide-react';
import { AppState, LessonMode, ScreenId } from '../types';
import { UI_COPY, t } from '../i18n/translations';
import { LESSON_MODULES } from '../data/lessons';
import { buildRecommendations } from '../lib/storage';

interface DashboardScreenProps {
  state: AppState;
  onNavigate: (screen: ScreenId, moduleId?: string, mode?: LessonMode) => void;
}

export function DashboardScreen({ state, onNavigate }: DashboardScreenProps) {
  const { language, profile, preferences, progress, sessions } = state;

  const totalMinutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);
  const completedCount = LESSON_MODULES.filter((m) => progress[m.id]?.completed).length;
  const recommendations = buildRecommendations(state);

  return (
    <div className="space-y-9">
      {/* Greeting & Primary Action */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[var(--nb-border)]">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--nb-ink-muted)]">
            {t(UI_COPY.tracks[profile.studyTrack], language)} ·{' '}
            {t(UI_COPY.lessons.modeTabs[preferences.primaryMode], language)} ·{' '}
            {t(UI_COPY.common.demoDataBadge, language)}
          </p>
          <h1 className="nb-headline text-2xl sm:text-3xl font-bold tracking-tight text-[var(--nb-ink)]">
            {t(UI_COPY.dashboard.greeting, language)} {profile.name}
          </h1>
          <p className="text-sm sm:text-base text-[var(--nb-ink-secondary)]">
            {t(UI_COPY.dashboard.subGreeting, language)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('workspace', state.activeModuleId, preferences.primaryMode)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors whitespace-nowrap"
          >
            <span>{t(UI_COPY.dashboard.resumeBtn, language)}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('onboarding')}
            className="px-4 py-2.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-surface)] hover:bg-[var(--nb-surface-muted)] text-sm font-medium text-[var(--nb-ink)] transition-colors whitespace-nowrap"
          >
            {t(UI_COPY.dashboard.reconfigureBtn, language)}
          </button>
        </div>
      </section>

      {/* 4-Column Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-1">
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.summaryLabels.focusMinutes, language)}
          </p>
          <p className="font-mono-data text-2xl font-semibold text-[var(--nb-ink)]">
            {totalMinutes}
            <span className="text-xs font-normal text-[var(--nb-ink-muted)] ml-1">
              {t(UI_COPY.common.minutes, language)}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-1">
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.summaryLabels.completedModules, language)}
          </p>
          <p className="font-mono-data text-2xl font-semibold text-[var(--nb-ink)]">
            {completedCount}
            <span className="text-sm font-normal text-[var(--nb-ink-muted)]"> / {LESSON_MODULES.length}</span>
          </p>
        </div>

        <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-1">
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.summaryLabels.sessionsLogged, language)}
          </p>
          <p className="font-mono-data text-2xl font-semibold text-[var(--nb-ink)]">
            {sessions.length}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-1">
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.summaryLabels.dailyGoal, language)}
          </p>
          <p className="font-mono-data text-2xl font-semibold text-[var(--nb-ink)]">
            {preferences.dailyTargetMinutes}
            <span className="text-xs font-normal text-[var(--nb-ink-muted)] ml-1">
              {t(UI_COPY.common.minutes, language)}
            </span>
          </p>
        </div>
      </section>

      {/* Personalized Recommendations */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[var(--nb-ink)]">
            {t(UI_COPY.dashboard.recommendationsTitle, language)}
          </h2>
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.recommendationsSubtitle, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.map((rec) => (
            <article
              key={rec.id}
              className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-[var(--nb-accent)]">
                  {t(rec.priorityLabel, language)}
                </p>
                <h3 className="text-base font-semibold text-[var(--nb-ink)]">
                  {t(rec.title, language)}
                </h3>
                <p className="text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                  {t(rec.rationale, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(rec.targetScreen, rec.targetModuleId, rec.targetMode)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--nb-accent)] hover:underline underline-offset-4 self-start"
              >
                <span>{t(UI_COPY.common.open, language)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Curriculum Modules */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[var(--nb-ink)]">
            {t(UI_COPY.dashboard.modulesTitle, language)}
          </h2>
          <p className="text-xs text-[var(--nb-ink-muted)]">
            {t(UI_COPY.dashboard.modulesSubtitle, language)}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] divide-y divide-[var(--nb-border)]">
          {LESSON_MODULES.map((mod) => {
            const p = progress[mod.id];
            const isCompleted = p?.completed;
            const modesCount = p?.completedModes.length ?? 0;
            const statusText = isCompleted
              ? t(UI_COPY.common.completed, language)
              : modesCount > 0
                ? t(UI_COPY.common.inProgress, language)
                : t(UI_COPY.common.notStarted, language);

            return (
              <div
                key={mod.id}
                className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--nb-ink-muted)]">
                    <span className="font-mono-data">0{mod.order}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(mod.category, language)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3 h-3" />
                      {mod.estimatedMinutes} {t(UI_COPY.common.minutes, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        isCompleted ? 'text-[var(--nb-positive)]' : 'text-[var(--nb-ink-secondary)]'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Circle className="w-3 h-3" />
                      )}
                      {statusText}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--nb-ink)]">
                    {t(mod.title, language)}
                  </h3>
                  <p className="text-sm text-[var(--nb-ink-secondary)]">
                    {t(mod.subtitle, language)}
                  </p>
                  <p className="text-xs text-[var(--nb-ink-muted)] pt-0.5 tabular-nums">
                    {t(UI_COPY.dashboard.modesTried, language)}: {modesCount}/3
                    {p?.bestQuizScore !== null && p?.bestQuizScore !== undefined && (
                      <>
                        {' · '}
                        {t(UI_COPY.dashboard.bestQuiz, language)}: {p.bestQuizScore}%
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('lessons', mod.id, preferences.primaryMode)}
                    className="px-4 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] hover:bg-[var(--nb-surface-muted)] text-xs font-medium text-[var(--nb-ink)] transition-colors whitespace-nowrap"
                  >
                    {t(UI_COPY.nav.lessons, language)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('workspace', mod.id, preferences.primaryMode)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <span>{isCompleted ? t(UI_COPY.common.continue, language) : t(UI_COPY.common.start, language)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
