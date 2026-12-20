import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Download,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  AccessibilitySettings,
  AppState,
  Language,
  LearnerPreferences,
  LessonMode,
  LetterSpacingMode,
  LineSpacingMode,
  PacingPreference,
  ThemeMode,
} from '../types';
import { UI_COPY, t } from '../i18n/translations';

interface SettingsScreenProps {
  state: AppState;
  onLanguageChange: (lang: Language) => void;
  onUpdateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  onUpdatePreferences: (patch: Partial<LearnerPreferences>) => void;
  onRerunOnboarding: () => void;
  onResetAll: () => void;
}

export function SettingsScreen({
  state,
  onLanguageChange,
  onUpdateAccessibility,
  onUpdatePreferences,
  onRerunOnboarding,
  onResetAll,
}: SettingsScreenProps) {
  const { language, accessibility, preferences } = state;
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const flashSaved = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neurobridge-local-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[var(--nb-border)]">
        <div className="space-y-1.5">
          <h1 className="nb-headline text-2xl sm:text-3xl font-bold tracking-tight text-[var(--nb-ink)]">
            {t(UI_COPY.settings.title, language)}
          </h1>
          <p className="text-sm sm:text-base text-[var(--nb-ink-secondary)]">
            {t(UI_COPY.settings.subtitle, language)}
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--nb-positive)] whitespace-nowrap">
            <CheckCircle2 className="w-4 h-4" />
            {t(UI_COPY.settings.savedNotice, language)}
          </span>
        )}
      </div>

      {/* Section 1: Language & Theme */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-6">
        <h2 className="text-base font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.settings.sections.display, language)}
        </h2>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-[var(--nb-ink)]">
            {t(UI_COPY.settings.languageLabel, language)}
          </span>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            {(['ko', 'en'] as Language[]).map((langOpt) => (
              <button
                key={langOpt}
                type="button"
                onClick={() => {
                  onLanguageChange(langOpt);
                  flashSaved();
                }}
                aria-pressed={language === langOpt}
                className={`py-2.5 px-4 rounded-lg border text-sm font-medium transition-colors ${
                  language === langOpt
                    ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                    : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                }`}
              >
                {langOpt === 'ko' ? UI_COPY.common.korean : UI_COPY.common.english}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-[var(--nb-ink)]">
            {t(UI_COPY.settings.themeLabel, language)}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(['light', 'warm', 'dark'] as ThemeMode[]).map((themeOpt) => (
              <button
                key={themeOpt}
                type="button"
                onClick={() => {
                  onUpdateAccessibility({ theme: themeOpt });
                  flashSaved();
                }}
                aria-pressed={accessibility.theme === themeOpt}
                className={`p-4 rounded-xl border text-left transition-colors ${
                  accessibility.theme === themeOpt
                    ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                    : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink)]'
                }`}
              >
                <span className="text-sm font-medium">{t(UI_COPY.settings.themes[themeOpt], language)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Reading & Typography */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-6">
        <h2 className="text-base font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.settings.sections.reading, language)}
        </h2>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="settings-font-scale" className="font-medium text-[var(--nb-ink)]">
              {t(UI_COPY.settings.fontScaleLabel, language)}
            </label>
            <span className="font-mono-data font-semibold text-[var(--nb-accent)]">
              {Math.round(accessibility.fontScale * 100)}%
            </span>
          </div>
          <input
            id="settings-font-scale"
            type="range"
            min={0.9}
            max={1.3}
            step={0.05}
            value={accessibility.fontScale}
            onChange={(e) => {
              onUpdateAccessibility({ fontScale: Number(e.target.value) });
              flashSaved();
            }}
            className="nb-slider w-full"
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-[var(--nb-ink)]">
            {t(UI_COPY.settings.lineSpacingLabel, language)}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(['compact', 'standard', 'relaxed', 'wide'] as LineSpacingMode[]).map((ls) => (
              <button
                key={ls}
                type="button"
                onClick={() => {
                  onUpdateAccessibility({ lineSpacing: ls });
                  flashSaved();
                }}
                aria-pressed={accessibility.lineSpacing === ls}
                className={`py-2.5 px-3 rounded-lg border text-xs font-medium transition-colors ${
                  accessibility.lineSpacing === ls
                    ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                    : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                }`}
              >
                {t(UI_COPY.settings.lineSpacings[ls], language)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-medium text-[var(--nb-ink)]">
            {t(UI_COPY.settings.letterSpacingLabel, language)}
          </span>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            {(['normal', 'spacious'] as LetterSpacingMode[]).map((lt) => (
              <button
                key={lt}
                type="button"
                onClick={() => {
                  onUpdateAccessibility({ letterSpacing: lt });
                  flashSaved();
                }}
                aria-pressed={accessibility.letterSpacing === lt}
                className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                  accessibility.letterSpacing === lt
                    ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                    : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                }`}
              >
                {t(UI_COPY.settings.letterSpacings[lt], language)}
              </button>
            ))}
          </div>
        </div>

        <p className="p-4 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)] nb-reading-measure text-sm">
          {t(UI_COPY.settings.previewSample, language)}
        </p>
      </section>

      {/* Section 3: Sensory & Focus Aids */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.settings.sections.motion, language)}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center justify-between gap-4 p-4 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
            <span className="text-sm text-[var(--nb-ink)]">
              {t(UI_COPY.settings.reducedMotionLabel, language)}
            </span>
            <input
              type="checkbox"
              checked={accessibility.reducedMotion}
              onChange={(e) => {
                onUpdateAccessibility({ reducedMotion: e.target.checked });
                flashSaved();
              }}
              className="w-4 h-4 accent-[var(--nb-accent)]"
            />
          </label>
          <label className="flex items-center justify-between gap-4 p-4 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] cursor-pointer">
            <span className="text-sm text-[var(--nb-ink)]">
              {t(UI_COPY.settings.readingGuideLabel, language)}
            </span>
            <input
              type="checkbox"
              checked={accessibility.readingGuide}
              onChange={(e) => {
                onUpdateAccessibility({ readingGuide: e.target.checked });
                flashSaved();
              }}
              className="w-4 h-4 accent-[var(--nb-accent)]"
            />
          </label>
        </div>
      </section>

      {/* Section 4: Default Learning Environment */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-5">
        <h2 className="text-base font-semibold text-[var(--nb-ink)]">
          {t(UI_COPY.settings.sections.learning, language)}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="block text-sm font-medium text-[var(--nb-ink)]">
              {t(UI_COPY.onboarding.primaryModeLabel, language)}
            </span>
            <div className="flex flex-wrap gap-2">
              {(['visual', 'written', 'audio'] as LessonMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    onUpdatePreferences({ primaryMode: m });
                    flashSaved();
                  }}
                  aria-pressed={preferences.primaryMode === m}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
                    preferences.primaryMode === m
                      ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                      : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                  }`}
                >
                  {t(UI_COPY.lessons.modeTabs[m], language)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-medium text-[var(--nb-ink)]">
              {t(UI_COPY.onboarding.sessionLengthLabel, language)}
            </span>
            <div className="flex flex-wrap gap-2">
              {(['10', '15', '25', '40'] as PacingPreference[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    onUpdatePreferences({ sessionLength: p });
                    flashSaved();
                  }}
                  aria-pressed={preferences.sessionLength === p}
                  className={`px-3.5 py-2 rounded-lg border font-mono-data text-xs font-medium transition-colors ${
                    preferences.sessionLength === p
                      ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                      : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                  }`}
                >
                  {p} {t(UI_COPY.common.minutes, language)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Privacy, Research Ethics & Data Controls */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[var(--nb-accent)] shrink-0" />
          <h2 className="text-base font-semibold text-[var(--nb-ink)]">
            {t(UI_COPY.settings.sections.privacy, language)}
          </h2>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-[var(--nb-ink-secondary)] leading-relaxed">
          {UI_COPY.welcome.privacyItems.map((item, idx) => (
            <li key={idx}>• {t(item, language)}</li>
          ))}
        </ul>

        <div className="p-4 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] space-y-2">
          <h3 className="text-xs font-semibold text-[var(--nb-ink)]">
            {t(UI_COPY.welcome.storedDataTitle, language)}
          </h3>
          <ul className="space-y-1 text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
            {UI_COPY.welcome.storedDataItems.map((entry, idx) => (
              <li key={idx}>• {t(entry, language)}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--nb-border)]">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] hover:bg-[var(--nb-surface-muted)] text-xs font-medium text-[var(--nb-ink)]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t(UI_COPY.settings.exportDataBtn, language)}</span>
          </button>

          <button
            type="button"
            onClick={onRerunOnboarding}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] hover:bg-[var(--nb-surface-muted)] text-xs font-medium text-[var(--nb-ink)]"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{t(UI_COPY.settings.rerunOnboardingBtn, language)}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--nb-alert)] text-xs font-medium text-[var(--nb-alert)] hover:bg-[var(--nb-alert-soft)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t(UI_COPY.settings.resetAllBtn, language)}</span>
            </button>
          ) : (
            <div className="w-full p-4 rounded-lg border border-[var(--nb-alert)] bg-[var(--nb-alert-soft)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[var(--nb-ink)]">
                  {t(UI_COPY.settings.resetConfirmTitle, language)}
                </p>
                <p className="text-xs text-[var(--nb-ink-secondary)]">
                  {t(UI_COPY.settings.resetConfirmDesc, language)}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-md border border-[var(--nb-border)] bg-[var(--nb-surface)] text-xs font-medium text-[var(--nb-ink)]"
                >
                  {t(UI_COPY.common.cancel, language)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetAll();
                  }}
                  className="px-3 py-1.5 rounded-md bg-[var(--nb-alert)] text-white text-xs font-medium"
                >
                  {t(UI_COPY.settings.resetConfirmYes, language)}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
