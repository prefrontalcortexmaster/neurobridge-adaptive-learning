import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import {
  AccessibilitySettings,
  AppState,
  LearnerPreferences,
  LessonMode,
  LineSpacingMode,
  NoiseSensitivity,
  PacingPreference,
  StudyTrack,
  TextDensity,
  ThemeMode,
} from '../types';
import { UI_COPY, t } from '../i18n/translations';

interface OnboardingScreenProps {
  state: AppState;
  onUpdatePreferences: (prefs: LearnerPreferences) => void;
  onUpdateAccessibility: (acc: AccessibilitySettings) => void;
  onComplete: (prefs: LearnerPreferences, acc: AccessibilitySettings) => void;
}

export function OnboardingScreen({
  state,
  onUpdatePreferences,
  onUpdateAccessibility,
  onComplete,
}: OnboardingScreenProps) {
  const { language } = state;
  const [step, setStep] = useState(0); // 0..3
  const [prefs, setPrefs] = useState<LearnerPreferences>(state.preferences);
  const [acc, setAcc] = useState<AccessibilitySettings>(state.accessibility);

  const togglePreferredMode = (mode: LessonMode) => {
    const exists = prefs.preferredModes.includes(mode);
    let nextModes: LessonMode[];
    if (exists) {
      if (prefs.preferredModes.length === 1) return; // keep at least one
      nextModes = prefs.preferredModes.filter((m) => m !== mode);
    } else {
      nextModes = [...prefs.preferredModes, mode];
    }
    const nextPrimary = nextModes.includes(prefs.primaryMode) ? prefs.primaryMode : nextModes[0];
    const updated = { ...prefs, preferredModes: nextModes, primaryMode: nextPrimary };
    setPrefs(updated);
    onUpdatePreferences(updated);
  };

  const toggleGoal = (goal: StudyTrack) => {
    const exists = prefs.goals.includes(goal);
    const nextGoals = exists
      ? prefs.goals.length > 1
        ? prefs.goals.filter((g) => g !== goal)
        : prefs.goals
      : [...prefs.goals, goal];
    const updated = { ...prefs, goals: nextGoals };
    setPrefs(updated);
    onUpdatePreferences(updated);
  };

  const updateAccLive = (patch: Partial<AccessibilitySettings>) => {
    const updated = { ...acc, ...patch };
    setAcc(updated);
    onUpdateAccessibility(updated);
  };

  const updatePrefsLive = (patch: Partial<LearnerPreferences>) => {
    const updated = { ...prefs, ...patch };
    setPrefs(updated);
    onUpdatePreferences(updated);
  };

  const currentStepMeta = UI_COPY.onboarding.steps[step];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-[var(--nb-ink-muted)]">
          {t(UI_COPY.onboarding.stepLabel, language)} {step + 1} / 4
        </p>
        <h1 className="nb-headline text-2xl sm:text-3xl font-bold tracking-tight text-[var(--nb-ink)]">
          {t(UI_COPY.onboarding.title, language)}
        </h1>
        <p className="text-sm sm:text-base text-[var(--nb-ink-secondary)] max-w-2xl">
          {t(UI_COPY.onboarding.subtitle, language)}
        </p>
      </div>

      {/* Stepper Bar */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4" role="tablist" aria-label={t(UI_COPY.onboarding.title, language)}>
        {UI_COPY.onboarding.steps.map((s, idx) => {
          const isCurrent = idx === step;
          const isDone = idx < step;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setStep(idx)}
              className="text-left group space-y-2"
            >
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  isCurrent
                    ? 'bg-[var(--nb-accent)]'
                    : isDone
                      ? 'bg-[var(--nb-positive)]'
                      : 'bg-[var(--nb-border)]'
                }`}
              />
              <span
                className={`block text-xs font-medium truncate ${
                  isCurrent ? 'text-[var(--nb-accent)]' : 'text-[var(--nb-ink-muted)] group-hover:text-[var(--nb-ink)]'
                }`}
              >
                0{idx + 1}. {t(s.title, language)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Step Content + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-[var(--nb-border)]">
            <h2 className="text-lg font-semibold text-[var(--nb-ink)]">
              {t(currentStepMeta.title, language)}
            </h2>
            <p className="text-sm text-[var(--nb-ink-secondary)]">
              {t(currentStepMeta.desc, language)}
            </p>
          </div>

          {/* STEP 1: Processing Modes */}
          {step === 0 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(['visual', 'written', 'audio'] as LessonMode[]).map((mode) => {
                  const selected = prefs.preferredModes.includes(mode);
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => togglePreferredMode(mode)}
                      aria-pressed={selected}
                      className={`p-4 rounded-xl border text-left space-y-2 transition-colors ${
                        selected
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] hover:border-[var(--nb-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-[var(--nb-ink)]">
                          {t(UI_COPY.lessons.modeTabs[mode], language)}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                            selected
                              ? 'border-[var(--nb-accent)] bg-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                              : 'border-[var(--nb-border-strong)]'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" />}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                        {t(UI_COPY.onboarding.modeDescriptions[mode], language)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.onboarding.primaryModeLabel, language)}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {prefs.preferredModes.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => updatePrefsLive({ primaryMode: mode })}
                        aria-pressed={prefs.primaryMode === mode}
                        className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                          prefs.primaryMode === mode
                            ? 'bg-[var(--nb-accent)] border-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                            : 'bg-[var(--nb-canvas)] border-[var(--nb-border)] text-[var(--nb-ink-secondary)] hover:text-[var(--nb-ink)]'
                        }`}
                      >
                        {t(UI_COPY.lessons.modeTabs[mode], language)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.onboarding.chunkingLabel, language)}
                  </label>
                  <div className="space-y-2">
                    {(['full', 'chunked', 'summary'] as TextDensity[]).map((density) => (
                      <button
                        key={density}
                        type="button"
                        onClick={() => updatePrefsLive({ chunkingPreference: density })}
                        aria-pressed={prefs.chunkingPreference === density}
                        className={`w-full px-3.5 py-2 rounded-lg text-xs font-medium border text-left transition-colors ${
                          prefs.chunkingPreference === density
                            ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                            : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)] hover:text-[var(--nb-ink)]'
                        }`}
                      >
                        {t(UI_COPY.onboarding.chunkingOptions[density], language)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Focus Rhythm & Pacing */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="block text-sm font-medium text-[var(--nb-ink)]">
                  {t(UI_COPY.onboarding.sessionLengthLabel, language)}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['10', '15', '25', '40'] as PacingPreference[]).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updatePrefsLive({ sessionLength: val })}
                      aria-pressed={prefs.sessionLength === val}
                      className={`py-3 px-4 rounded-xl border text-center transition-colors ${
                        prefs.sessionLength === val
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink)]'
                      }`}
                    >
                      <span className="font-mono-data text-lg font-semibold">{val}</span>
                      <span className="text-xs ml-1">{t(UI_COPY.common.minutes, language)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="daily-goal-slider" className="font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.onboarding.dailyTargetLabel, language)}
                  </label>
                  <span className="font-mono-data font-medium text-[var(--nb-accent)]">
                    {prefs.dailyTargetMinutes} {t(UI_COPY.common.minutes, language)}
                  </span>
                </div>
                <input
                  id="daily-goal-slider"
                  type="range"
                  min={15}
                  max={90}
                  step={5}
                  value={prefs.dailyTargetMinutes}
                  onChange={(e) => updatePrefsLive({ dailyTargetMinutes: Number(e.target.value) })}
                  className="nb-slider w-full"
                />
              </div>

              <div className="space-y-3 pt-1">
                <label className="flex items-center justify-between gap-4 p-3.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
                  <span className="text-sm text-[var(--nb-ink)]">
                    {t(UI_COPY.onboarding.breakReminderLabel, language)}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.breakReminders}
                    onChange={(e) => updatePrefsLive({ breakReminders: e.target.checked })}
                    className="w-4 h-4 accent-[var(--nb-accent)]"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 p-3.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
                  <span className="text-sm text-[var(--nb-ink)]">
                    {t(UI_COPY.onboarding.microGoalsLabel, language)}
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs.microGoals}
                    onChange={(e) => updatePrefsLive({ microGoals: e.target.checked })}
                    className="w-4 h-4 accent-[var(--nb-accent)]"
                  />
                </label>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--nb-ink)]">
                  {t(UI_COPY.onboarding.noiseLabel, language)}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['quiet', 'gentle', 'flexible'] as NoiseSensitivity[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => updatePrefsLive({ noiseSensitivity: opt })}
                      aria-pressed={prefs.noiseSensitivity === opt}
                      className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium text-center transition-colors ${
                        prefs.noiseSensitivity === opt
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                      }`}
                    >
                      {t(UI_COPY.onboarding.noiseOptions[opt], language)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Sensory & Reading Comfort */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="block text-sm font-medium text-[var(--nb-ink)]">
                  {t(UI_COPY.settings.themeLabel, language)}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['light', 'warm', 'dark'] as ThemeMode[]).map((themeOption) => (
                    <button
                      key={themeOption}
                      type="button"
                      onClick={() => updateAccLive({ theme: themeOption })}
                      aria-pressed={acc.theme === themeOption}
                      className={`p-4 rounded-xl border text-left transition-colors ${
                        acc.theme === themeOption
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)]'
                      }`}
                    >
                      <span className="block text-sm font-medium text-[var(--nb-ink)]">
                        {t(UI_COPY.settings.themes[themeOption], language)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="onb-font-scale" className="font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.settings.fontScaleLabel, language)}
                  </label>
                  <span className="font-mono-data font-medium text-[var(--nb-accent)]">
                    {Math.round(acc.fontScale * 100)}%
                  </span>
                </div>
                <input
                  id="onb-font-scale"
                  type="range"
                  min={0.9}
                  max={1.25}
                  step={0.05}
                  value={acc.fontScale}
                  onChange={(e) => updateAccLive({ fontScale: Number(e.target.value) })}
                  className="nb-slider w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--nb-ink)]">
                  {t(UI_COPY.settings.lineSpacingLabel, language)}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['compact', 'standard', 'relaxed', 'wide'] as LineSpacingMode[]).map((ls) => (
                    <button
                      key={ls}
                      type="button"
                      onClick={() => updateAccLive({ lineSpacing: ls })}
                      aria-pressed={acc.lineSpacing === ls}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        acc.lineSpacing === ls
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                      }`}
                    >
                      {t(UI_COPY.settings.lineSpacings[ls], language)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
                  <span className="text-sm text-[var(--nb-ink)]">
                    {t(UI_COPY.settings.reducedMotionLabel, language)}
                  </span>
                  <input
                    type="checkbox"
                    checked={acc.reducedMotion}
                    onChange={(e) => updateAccLive({ reducedMotion: e.target.checked })}
                    className="w-4 h-4 accent-[var(--nb-accent)]"
                  />
                </label>
                <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
                  <span className="text-sm text-[var(--nb-ink)]">
                    {t(UI_COPY.settings.readingGuideLabel, language)}
                  </span>
                  <input
                    type="checkbox"
                    checked={acc.readingGuide}
                    onChange={(e) => updateAccLive({ readingGuide: e.target.checked })}
                    className="w-4 h-4 accent-[var(--nb-accent)]"
                  />
                </label>
              </div>
            </div>
          )}

          {/* STEP 4: Goals & Transparent Notice */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2.5">
                <label className="block text-sm font-medium text-[var(--nb-ink)]">
                  {t(UI_COPY.onboarding.goalsLabel, language)}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(UI_COPY.tracks) as StudyTrack[]).map((track) => {
                    const selected = prefs.goals.includes(track);
                    return (
                      <button
                        key={track}
                        type="button"
                        onClick={() => toggleGoal(track)}
                        aria-pressed={selected}
                        className={`p-4 rounded-xl border flex items-center justify-between text-left transition-colors ${
                          selected
                            ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                            : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink)]'
                        }`}
                      >
                        <span className="text-sm font-medium">{t(UI_COPY.tracks[track], language)}</span>
                        {selected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface-subtle)] flex items-start gap-3">
                <Info className="w-4 h-4 text-[var(--nb-accent)] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                  <p>{t(UI_COPY.onboarding.ruleSummary, language)}</p>
                  <p>{t(UI_COPY.common.prototypeNotice, language)}</p>
                </div>
              </div>
            </div>
          )}

          {/* Step Footer Controls */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--nb-border)]">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--nb-border)] text-sm font-medium text-[var(--nb-ink)] disabled:opacity-40 hover:bg-[var(--nb-surface-muted)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t(UI_COPY.common.back, language)}</span>
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(3, s + 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors"
              >
                <span>{t(UI_COPY.common.next, language)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onComplete(prefs, acc)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors"
              >
                <Check className="w-4 h-4" />
                <span>{t(UI_COPY.onboarding.completeBtn, language)}</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Recommendation Summary Rail */}
        <aside className="lg:col-span-4 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-5">
          <h3 className="text-sm font-semibold text-[var(--nb-ink)] pb-3 border-b border-[var(--nb-border)]">
            {t(UI_COPY.onboarding.previewTitle, language)}
          </h3>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-xs text-[var(--nb-ink-muted)]">
                {t(UI_COPY.onboarding.primaryModeLabel, language)}
              </dt>
              <dd className="font-medium text-[var(--nb-ink)] mt-0.5">
                {t(UI_COPY.lessons.modeTabs[prefs.primaryMode], language)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--nb-ink-muted)]">
                {t(UI_COPY.onboarding.chunkingLabel, language)}
              </dt>
              <dd className="font-medium text-[var(--nb-ink)] mt-0.5">
                {t(UI_COPY.onboarding.chunkingOptions[prefs.chunkingPreference], language)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--nb-ink-muted)]">
                {t(UI_COPY.onboarding.sessionLengthLabel, language)}
              </dt>
              <dd className="font-mono-data font-medium text-[var(--nb-ink)] mt-0.5">
                {prefs.sessionLength} {t(UI_COPY.common.minutes, language)} · {t(UI_COPY.onboarding.dailyTargetLabel, language)}{' '}
                {prefs.dailyTargetMinutes}
                {t(UI_COPY.common.minutes, language)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--nb-ink-muted)]">
                {t(UI_COPY.settings.themeLabel, language)}
              </dt>
              <dd className="font-medium text-[var(--nb-ink)] mt-0.5">
                {t(UI_COPY.settings.themes[acc.theme], language)} · {Math.round(acc.fontScale * 100)}%
              </dd>
            </div>
          </dl>
          <p className="text-xs text-[var(--nb-ink-muted)] pt-3 border-t border-[var(--nb-border)] leading-relaxed">
            {t(UI_COPY.common.localOnlyNotice, language)}
          </p>
        </aside>
      </div>
    </div>
  );
}
