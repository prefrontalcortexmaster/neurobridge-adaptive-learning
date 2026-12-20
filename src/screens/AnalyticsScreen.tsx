import React, { useMemo } from 'react';
import { CheckCircle2, Circle, Plus } from 'lucide-react';
import { AppState, LessonMode } from '../types';
import { UI_COPY, t } from '../i18n/translations';
import { LESSON_MODULES } from '../data/lessons';

interface AnalyticsScreenProps {
  state: AppState;
  onAddSampleSession: () => void;
}

export function AnalyticsScreen({ state, onAddSampleSession }: AnalyticsScreenProps) {
  const { language, sessions, progress, preferences, checkIns } = state;

  // Last 7 days bar data
  const weeklyData = useMemo(() => {
    const days: { date: string; label: string; minutes: number }[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const iso = d.toISOString().split('T')[0];
      const dayLabel = d.toLocaleDateString(language === 'ko' ? 'ko-KR' : 'en-US', {
        month: 'numeric',
        day: 'numeric',
      });
      const mins = sessions
        .filter((s) => s.date === iso)
        .reduce((acc, s) => acc + s.durationMinutes, 0);
      days.push({ date: iso, label: dayLabel, minutes: mins });
    }
    return days;
  }, [sessions, language]);

  const maxWeeklyMinutes = Math.max(
    preferences.dailyTargetMinutes + 10,
    ...weeklyData.map((d) => d.minutes),
    40
  );

  // Modality share breakdown
  const modalityShare = useMemo(() => {
    const totals: Record<LessonMode, number> = { visual: 0, written: 0, audio: 0 };
    for (const s of sessions) {
      totals[s.mode] += s.durationMinutes;
    }
    const grand = totals.visual + totals.written + totals.audio;
    return (['visual', 'written', 'audio'] as LessonMode[]).map((mode) => ({
      mode,
      minutes: totals[mode],
      percent: grand > 0 ? Math.round((totals[mode] / grand) * 100) : 0,
    }));
  }, [sessions]);

  const totalMinutes = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[var(--nb-border)]">
        <div className="space-y-1.5">
          <h1 className="nb-headline text-2xl sm:text-3xl font-bold tracking-tight text-[var(--nb-ink)]">
            {t(UI_COPY.analytics.title, language)}
          </h1>
          <p className="text-sm sm:text-base text-[var(--nb-ink-secondary)]">
            {t(UI_COPY.analytics.subtitle, language)}
          </p>
        </div>

        <button
          type="button"
          onClick={onAddSampleSession}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-xs font-medium transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{t(UI_COPY.analytics.addDemoBtn, language)}</span>
        </button>
      </div>

      {/* Clear Demo Data Disclosure */}
      <div className="text-xs text-[var(--nb-ink-muted)] bg-[var(--nb-surface)] border border-[var(--nb-border)] rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>{t(UI_COPY.analytics.demoBanner, language)}</span>
        <span className="font-mono-data whitespace-nowrap shrink-0 text-[var(--nb-ink-secondary)]">
          {t(UI_COPY.analytics.demoCountsLabel, language)}: {t(UI_COPY.analytics.demoLabel, language)}{' '}
          {sessions.filter((s) => s.isDemo).length} · {t(UI_COPY.analytics.localLabel, language)}{' '}
          {sessions.filter((s) => !s.isDemo).length}
        </span>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Weekly Focused Minutes SVG Bar Chart */}
        <section className="lg:col-span-7 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-6 space-y-4 flex flex-col">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.analytics.weeklyTitle, language)}
            </h2>
            <span className="text-xs font-mono-data text-[var(--nb-ink-muted)]">
              {t(UI_COPY.analytics.targetLine, language)}: {preferences.dailyTargetMinutes}
              {t(UI_COPY.common.minutes, language)}
            </span>
          </div>

          <div className="w-full overflow-x-auto flex-1">
            <svg
              viewBox="0 0 520 220"
              className="w-full h-auto min-w-[320px]"
              role="img"
              aria-label={t(UI_COPY.analytics.weeklyTitle, language)}
            >
              {/* Grid lines */}
              {[0, 0.5, 1].map((ratio) => {
                const y = 20 + (1 - ratio) * 160;
                const val = Math.round(maxWeeklyMinutes * ratio);
                return (
                  <g key={ratio}>
                    <line
                      x1="40"
                      y1={y}
                      x2="504"
                      y2={y}
                      stroke="var(--nb-border)"
                      strokeWidth="1"
                    />
                    <text
                      x="32"
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--nb-ink-muted)"
                      className="font-mono-data"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Daily goal dashed line */}
              {(() => {
                const goalY = 20 + (1 - preferences.dailyTargetMinutes / maxWeeklyMinutes) * 160;
                return (
                  <line
                    x1="40"
                    y1={goalY}
                    x2="504"
                    y2={goalY}
                    stroke="var(--nb-positive)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                );
              })()}

              {/* Bars */}
              {weeklyData.map((d, idx) => {
                const colW = (504 - 40) / weeklyData.length;
                const barW = Math.min(38, colW * 0.55);
                const x = 40 + idx * colW + (colW - barW) / 2;
                const barH = Math.max(2, (d.minutes / maxWeeklyMinutes) * 160);
                const y = 180 - barH;
                const metGoal = d.minutes >= preferences.dailyTargetMinutes;
                return (
                  <g key={d.date}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={barH}
                      rx="4"
                      fill={metGoal ? 'var(--nb-accent)' : 'var(--nb-blue)'}
                      opacity={d.minutes === 0 ? 0.25 : 1}
                    />
                    <text
                      x={x + barW / 2}
                      y={Math.max(14, y - 6)}
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--nb-ink-secondary)"
                      className="font-mono-data"
                    >
                      {d.minutes}
                    </text>
                    <text
                      x={x + barW / 2}
                      y="202"
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--nb-ink-muted)"
                      className="font-mono-data"
                    >
                      {d.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        {/* Modality Engagement Breakdown */}
        <section className="lg:col-span-5 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-6 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.analytics.modeDistTitle, language)}
            </h2>

            <div className="space-y-4 pt-1">
              {modalityShare.map(({ mode, minutes, percent }) => {
                const barColor =
                  mode === 'visual'
                    ? 'bg-[var(--nb-accent)]'
                    : mode === 'written'
                      ? 'bg-[var(--nb-blue)]'
                      : 'bg-[var(--nb-positive)]';
                return (
                  <div key={mode} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[var(--nb-ink)]">
                        {t(UI_COPY.lessons.modeTabs[mode], language)}
                      </span>
                      <span className="font-mono-data text-xs text-[var(--nb-ink-secondary)]">
                        {minutes}
                        {t(UI_COPY.common.minutes, language)} ({percent}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[var(--nb-surface-muted)] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barColor}`}
                        style={{ width: `${Math.max(percent, 2)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--nb-border)] flex items-center justify-between text-xs text-[var(--nb-ink-muted)]">
            <span>{t(UI_COPY.dashboard.summaryLabels.focusMinutes, language)}</span>
            <span className="font-mono-data text-sm font-semibold text-[var(--nb-ink)]">
              {totalMinutes} {t(UI_COPY.common.minutes, language)}
            </span>
          </div>
        </section>
      </div>

      {/* Module Mastery Table */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] overflow-hidden">
        <div className="p-5 sm:px-6 border-b border-[var(--nb-border)]">
          <h2 className="text-base font-semibold text-[var(--nb-ink)]">
            {t(UI_COPY.analytics.tableTitle, language)}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--nb-border)] bg-[var(--nb-surface-subtle)] text-xs font-medium text-[var(--nb-ink-muted)]">
                <th className="py-3 px-5 text-left">{t(UI_COPY.analytics.headers.module, language)}</th>
                <th className="py-3 px-4 text-left">{t(UI_COPY.analytics.headers.status, language)}</th>
                <th className="py-3 px-4 text-right">{t(UI_COPY.analytics.headers.modes, language)}</th>
                <th className="py-3 px-4 text-right">{t(UI_COPY.analytics.headers.score, language)}</th>
                <th className="py-3 px-5 text-right">{t(UI_COPY.analytics.headers.minutes, language)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--nb-border)]">
              {LESSON_MODULES.map((mod) => {
                const p = progress[mod.id];
                const mins = sessions
                  .filter((s) => s.moduleId === mod.id)
                  .reduce((acc, s) => acc + s.durationMinutes, 0);
                const isDone = p?.completed;
                const explored = p?.completedModes.length ?? 0;
                return (
                  <tr key={mod.id} className="hover:bg-[var(--nb-surface-subtle)] transition-colors">
                    <td className="py-3.5 px-5 font-medium text-[var(--nb-ink)] whitespace-nowrap">
                      0{mod.order}. {t(mod.title, language)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                          isDone ? 'text-[var(--nb-positive)]' : 'text-[var(--nb-ink-secondary)]'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3 h-3" />
                        )}
                        {isDone
                          ? t(UI_COPY.common.completed, language)
                          : explored > 0
                            ? t(UI_COPY.common.inProgress, language)
                            : t(UI_COPY.common.notStarted, language)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-data text-[var(--nb-ink-secondary)]">
                      {explored} / 3
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-data text-[var(--nb-ink-secondary)]">
                      {p?.bestQuizScore !== null && p?.bestQuizScore !== undefined
                        ? `${p.bestQuizScore}%`
                        : '—'}
                    </td>
                    <td className="py-3.5 px-5 text-right font-mono-data font-medium text-[var(--nb-ink)]">
                      {mins} {t(UI_COPY.common.minutes, language)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cognitive Load Check-In History */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.analytics.checkInTitle, language)}
        </h2>
        {checkIns.length === 0 ? (
          <p className="text-sm text-[var(--nb-ink-muted)]">
            {t(UI_COPY.analytics.emptyCheckIns, language)}
          </p>
        ) : (
          <ul className="divide-y divide-[var(--nb-border)]">
            {checkIns.slice(0, 6).map((c) => {
              const mod = LESSON_MODULES.find((m) => m.id === c.moduleId);
              const dateLabel = new Date(c.timestamp).toLocaleDateString(
                language === 'ko' ? 'ko-KR' : 'en-US',
                { month: 'short', day: 'numeric' }
              );
              return (
                <li key={c.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-data text-xs text-[var(--nb-ink-muted)]">{dateLabel}</span>
                    <span aria-hidden="true" className="text-[var(--nb-ink-muted)]">·</span>
                    <span className="font-medium text-[var(--nb-ink)]">
                      {mod ? t(mod.title, language) : c.moduleId}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[var(--nb-ink-secondary)]">
                    <span className="font-medium">{t(UI_COPY.workspace.loadLevels[c.load], language)}</span>
                    <span aria-hidden="true">→</span>
                    <span>{t(UI_COPY.analytics.actionLabels[c.actionTaken], language)}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
