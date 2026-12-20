import React, { useState } from 'react';
import { ArrowRight, Check, Languages, ShieldCheck, X } from 'lucide-react';
import { AppState, Language, ScreenId, StudyTrack } from '../types';
import { UI_COPY, t } from '../i18n/translations';

interface WelcomeScreenProps {
  state: AppState;
  onLanguageChange: (lang: Language) => void;
  onEnter: (
    payload: { name: string; email: string; studyTrack: StudyTrack; isGuest: boolean },
    targetScreen: ScreenId
  ) => void;
}

const HERO_IMG = '/src/assets/images/hero_neurobridge_studio_1797744692544.jpg';

export function WelcomeScreen({ state, onLanguageChange, onEnter }: WelcomeScreenProps) {
  const { language, profile } = state;
  const [entryMode, setEntryMode] = useState<'guest' | 'profile'>(profile.isGuest ? 'guest' : 'profile');
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email === 'student.demo@neurobridge.edu' ? '' : profile.email);
  const [studyTrack, setStudyTrack] = useState<StudyTrack>(profile.studyTrack);
  const [consentChecked, setConsentChecked] = useState(Boolean(profile.consentAcceptedAt));
  const [showError, setShowError] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleSubmit = (target: ScreenId) => {
    if (!consentChecked) {
      setShowError(true);
      return;
    }
    setShowError(false);
    const resolvedName =
      entryMode === 'guest'
        ? language === 'ko'
          ? '김하은'
          : 'Haeun Kim'
        : name.trim() || (language === 'ko' ? '학습자' : 'Learner');
    onEnter(
      {
        name: resolvedName,
        email: email.trim() || 'student.demo@neurobridge.edu',
        studyTrack,
        isGuest: entryMode === 'guest',
      },
      target
    );
  };

  return (
    <div className="min-h-screen bg-[var(--nb-canvas)] text-[var(--nb-ink)] flex flex-col">
      {/* Top Bar Contract: Wordmark — Clean Links — Single Control */}
      <header className="sticky top-0 z-30 border-b border-[var(--nb-border)] bg-[var(--nb-surface)]/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#welcome-top"
            className="text-lg font-bold tracking-tight text-[var(--nb-ink)] whitespace-nowrap shrink-0"
          >
            {UI_COPY.brand}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--nb-ink-secondary)]">
            <a href="#about" className="hover:text-[var(--nb-ink)] transition-colors whitespace-nowrap shrink-0">
              {t(UI_COPY.welcome.aboutNav, language)}
            </a>
            <a href="#features" className="hover:text-[var(--nb-ink)] transition-colors whitespace-nowrap shrink-0">
              {t(UI_COPY.welcome.featureListTitle, language)}
            </a>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[var(--nb-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              {language === 'ko' ? '개인정보 안내' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => onEnter({ name, email, studyTrack, isGuest: true }, 'lessons')}
              className="hover:text-[var(--nb-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.lessons, language)}
            </button>
            <button
              type="button"
              onClick={() => onEnter({ name, email, studyTrack, isGuest: true }, 'analytics')}
              className="hover:text-[var(--nb-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.analytics, language)}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onLanguageChange(language === 'ko' ? 'en' : 'ko')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-surface)] text-xs font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)] transition-colors whitespace-nowrap shrink-0"
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{language === 'ko' ? 'English' : '한국어'}</span>
          </button>
        </div>
      </header>

      {/* Main Split Hero & Account Entry */}
      <main id="welcome-top" className="flex-1">
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Editorial Intro + Account Entry Panel */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[var(--nb-ink-muted)] tracking-wide">
                  {t(UI_COPY.welcome.eyebrow, language)}
                </p>
                <h1 className="nb-headline text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.18] text-[var(--nb-ink)]">
                  {t(UI_COPY.welcome.title, language)}
                </h1>
                <p className="text-base sm:text-[1.0625rem] text-[var(--nb-ink-secondary)] max-w-2xl leading-relaxed">
                  {t(UI_COPY.welcome.subtitle, language)}
                </p>
              </div>

              {/* Account Entry Card */}
              <div className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold text-[var(--nb-ink)]">
                      {t(UI_COPY.welcome.entryTitle, language)}
                    </h2>
                    <p className="text-xs text-[var(--nb-ink-muted)] mt-1">
                      {t(UI_COPY.welcome.entryDesc, language)}
                    </p>
                  </div>
                  <div className="flex items-center p-1 rounded-lg bg-[var(--nb-surface-muted)] shrink-0 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={() => setEntryMode('guest')}
                      aria-pressed={entryMode === 'guest'}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        entryMode === 'guest'
                          ? 'bg-[var(--nb-surface)] text-[var(--nb-ink)] shadow-sm'
                          : 'text-[var(--nb-ink-muted)] hover:text-[var(--nb-ink)]'
                      }`}
                    >
                      {t(UI_COPY.welcome.guestTab, language)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEntryMode('profile')}
                      aria-pressed={entryMode === 'profile'}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                        entryMode === 'profile'
                          ? 'bg-[var(--nb-surface)] text-[var(--nb-ink)] shadow-sm'
                          : 'text-[var(--nb-ink-muted)] hover:text-[var(--nb-ink)]'
                      }`}
                    >
                      {t(UI_COPY.welcome.profileTab, language)}
                    </button>
                  </div>
                </div>

                {entryMode === 'profile' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="space-y-1.5">
                      <label htmlFor="wb-name" className="block text-xs font-medium text-[var(--nb-ink-secondary)]">
                        {t(UI_COPY.welcome.nameLabel, language)}
                      </label>
                      <input
                        id="wb-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t(UI_COPY.welcome.namePlaceholder, language)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-sm text-[var(--nb-ink)] placeholder:text-[var(--nb-ink-muted)] focus:border-[var(--nb-accent)] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="wb-email" className="block text-xs font-medium text-[var(--nb-ink-secondary)]">
                        {t(UI_COPY.welcome.emailLabel, language)}
                      </label>
                      <input
                        id="wb-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@university.edu"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-sm text-[var(--nb-ink)] placeholder:text-[var(--nb-ink-muted)] focus:border-[var(--nb-accent)] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label htmlFor="wb-track" className="block text-xs font-medium text-[var(--nb-ink-secondary)]">
                        {t(UI_COPY.welcome.trackLabel, language)}
                      </label>
                      <select
                        id="wb-track"
                        value={studyTrack}
                        onChange={(e) => setStudyTrack(e.target.value as StudyTrack)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-sm text-[var(--nb-ink)] focus:border-[var(--nb-accent)] focus:outline-none"
                      >
                        {(Object.keys(UI_COPY.tracks) as StudyTrack[]).map((trackKey) => (
                          <option key={trackKey} value={trackKey}>
                            {t(UI_COPY.tracks[trackKey], language)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Consent & Privacy Checkbox */}
                <div className="space-y-2 pt-1">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={consentChecked}
                      onClick={() => {
                        setConsentChecked((prev) => !prev);
                        setShowError(false);
                      }}
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        consentChecked
                          ? 'bg-[var(--nb-accent)] border-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                          : 'border-[var(--nb-border-strong)] bg-[var(--nb-canvas)]'
                      }`}
                    >
                      {consentChecked && <Check className="w-3.5 h-3.5" />}
                    </button>
                    <span className="text-xs leading-relaxed text-[var(--nb-ink-secondary)]">
                      {t(UI_COPY.welcome.consentLabel, language)}{' '}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPrivacyOpen(true);
                        }}
                        className="text-[var(--nb-accent)] underline underline-offset-2 font-medium"
                      >
                        {t(UI_COPY.welcome.viewPrivacy, language)}
                      </button>
                    </span>
                  </label>
                  {showError && (
                    <p role="alert" className="text-xs font-medium text-[var(--nb-alert)]">
                      {t(UI_COPY.welcome.consentError, language)}
                    </p>
                  )}
                </div>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSubmit('onboarding')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <span>{t(UI_COPY.welcome.startOnboardingBtn, language)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSubmit('dashboard')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[var(--nb-border-strong)] bg-[var(--nb-surface)] hover:bg-[var(--nb-surface-muted)] text-[var(--nb-ink)] text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    {t(UI_COPY.welcome.enterDashboardBtn, language)}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Generated Academic Visual */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-xl overflow-hidden border border-[var(--nb-border)] bg-[var(--nb-surface-muted)] relative min-h-[280px]">
                {!imgFailed ? (
                  <img
                    src={HERO_IMG}
                    alt={
                      language === 'ko'
                        ? '신경망 구조를 연상시키는 유리 조형물과 정돈된 대학 연구실 책상'
                        : 'Calm sunlit university study desk with layered glass structures representing neural pathways'
                    }
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[var(--nb-accent-soft)] to-[var(--nb-surface-muted)]">
                    <ShieldCheck className="w-10 h-10 text-[var(--nb-accent)] mb-3" />
                    <p className="text-sm font-medium text-[var(--nb-ink)]">{UI_COPY.brand}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Core Research Pillars Section */}
        <section id="features" className="border-t border-[var(--nb-border)] bg-[var(--nb-surface)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
            <h2 className="text-lg font-semibold text-[var(--nb-ink)] mb-6">
              {t(UI_COPY.welcome.featureListTitle, language)}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {UI_COPY.welcome.features.map((item, idx) => (
                <div key={idx} className="space-y-2 border-t border-[var(--nb-border)] pt-4">
                  <p className="font-mono-data text-xs text-[var(--nb-ink-muted)]">
                    0{idx + 1}.
                  </p>
                  <h3 className="text-base font-semibold text-[var(--nb-ink)]">
                    {t(item.title, language)}
                  </h3>
                  <p className="text-sm text-[var(--nb-ink-secondary)] leading-relaxed">
                    {t(item.desc, language)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About NeuroBridge Section (Presentation Readiness) */}
        <section id="about" className="border-t border-[var(--nb-border)] bg-[var(--nb-canvas)]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 space-y-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="text-lg font-semibold text-[var(--nb-ink)]">
                {t(UI_COPY.welcome.aboutTitle, language)}
              </h2>
              <p className="text-sm text-[var(--nb-ink-muted)]">
                {t(UI_COPY.welcome.aboutSubtitle, language)}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {UI_COPY.welcome.aboutCards.map((card, idx) => (
                <article
                  key={idx}
                  className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 space-y-2"
                >
                  <h3 className="text-sm font-semibold text-[var(--nb-accent)]">
                    {t(card.label, language)}
                  </h3>
                  <p className="text-sm text-[var(--nb-ink-secondary)] leading-relaxed">
                    {t(card.desc, language)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--nb-border)] bg-[var(--nb-canvas)] py-5 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--nb-ink-muted)]">
          <span>{t(UI_COPY.common.prototypeNotice, language)}</span>
          <span>{t(UI_COPY.common.localOnlyNotice, language)}</span>
        </div>
      </footer>

      {/* Privacy & Ethics Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-dialog-title"
        >
          <div className="w-full max-w-lg rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-6 space-y-5 shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[var(--nb-accent)] shrink-0" />
                <h2 id="privacy-dialog-title" className="text-lg font-semibold text-[var(--nb-ink)]">
                  {t(UI_COPY.welcome.privacyModalTitle, language)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={t(UI_COPY.common.close, language)}
                className="p-1.5 rounded-lg text-[var(--nb-ink-muted)] hover:bg-[var(--nb-surface-muted)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ul className="space-y-3 text-sm text-[var(--nb-ink-secondary)] leading-relaxed max-h-[45vh] overflow-y-auto pr-1">
              {UI_COPY.welcome.privacyItems.map((item, idx) => (
                <li key={idx} className="pb-3 border-b border-[var(--nb-border)] last:border-b-0 last:pb-0">
                  {t(item, language)}
                </li>
              ))}
              <li className="pt-2 space-y-1.5">
                <p className="text-xs font-semibold text-[var(--nb-ink)]">
                  {t(UI_COPY.welcome.storedDataTitle, language)}
                </p>
                <ul className="space-y-1 text-xs text-[var(--nb-ink-muted)]">
                  {UI_COPY.welcome.storedDataItems.map((entry, idx) => (
                    <li key={idx}>• {t(entry, language)}</li>
                  ))}
                </ul>
              </li>
            </ul>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 rounded-lg bg-[var(--nb-accent)] text-[var(--nb-accent-ink)] text-sm font-medium hover:bg-[var(--nb-accent-hover)]"
              >
                {t(UI_COPY.common.close, language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
