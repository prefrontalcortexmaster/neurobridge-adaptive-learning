import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Compass,
  Home,
  Languages,
  Layers,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { AppState, Language, ScreenId } from '../types';
import { UI_COPY, t } from '../i18n/translations';

interface AppShellProps {
  state: AppState;
  focusMode: boolean;
  onToggleFocusMode?: () => void;
  onNavigate: (screen: ScreenId) => void;
  onLanguageChange: (lang: Language) => void;
  children: React.ReactNode;
}

const AVATAR_URL = '/src/assets/images/avatar_student_profile_1797744690850.jpg';

const NAV_ITEMS: { id: ScreenId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', icon: Home },
  { id: 'workspace', icon: Layers },
  { id: 'lessons', icon: BookOpen },
  { id: 'analytics', icon: BarChart3 },
  { id: 'onboarding', icon: Compass },
  { id: 'settings', icon: SlidersHorizontal },
];

export function AppShell({
  state,
  focusMode,
  onToggleFocusMode,
  onNavigate,
  onLanguageChange,
  children,
}: AppShellProps) {
  const { language, activeScreen, profile, accessibility } = state;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pointerY, setPointerY] = useState<number>(280);

  useEffect(() => {
    if (!accessibility.readingGuide) return;
    const handleMove = (event: MouseEvent) => {
      setPointerY(event.clientY);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [accessibility.readingGuide]);

  const handleNavClick = (screen: ScreenId) => {
    onNavigate(screen);
    setMobileMenuOpen(false);
  };

  const showSidebar = !focusMode;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--nb-canvas)] text-[var(--nb-ink)]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--nb-accent)] focus:text-[var(--nb-accent-ink)] focus:text-sm focus:font-medium"
      >
        {t(UI_COPY.common.skipToContent, language)}
      </a>

      {/* Optional pointer reading guide ruler */}
      {accessibility.readingGuide && (
        <div
          aria-hidden="true"
          className="nb-reading-ruler hidden md:block"
          style={{ top: `${pointerY}px` }}
        />
      )}

      {/* Desktop Sidebar */}
      {showSidebar && (
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-[var(--nb-border)] bg-[var(--nb-surface)] sticky top-0 h-screen">
          {/* Brand zone */}
          <div className="px-6 py-5 border-b border-[var(--nb-border)] flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="text-left focus-visible:rounded"
            >
              <span className="text-lg font-bold tracking-tight text-[var(--nb-ink)] whitespace-nowrap">
                {UI_COPY.brand}
              </span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label={language === 'ko' ? '주요 메뉴' : 'Primary navigation'} className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const isActive = activeScreen === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                      : 'text-[var(--nb-ink-secondary)] hover:bg-[var(--nb-surface-muted)] hover:text-[var(--nb-ink)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap truncate">{t(UI_COPY.nav[id], language)}</span>
                </button>
              );
            })}
          </nav>

          {/* Language & Learner footer */}
          <div className="p-4 border-t border-[var(--nb-border)] space-y-4">
            {/* Persistent KO / EN Switcher */}
            <div
              role="group"
              aria-label={language === 'ko' ? '언어 선택' : 'Language selector'}
              className="flex items-center gap-1 p-1 rounded-lg bg-[var(--nb-surface-muted)]"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('ko')}
                aria-pressed={language === 'ko'}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  language === 'ko'
                    ? 'bg-[var(--nb-surface)] text-[var(--nb-ink)] shadow-sm'
                    : 'text-[var(--nb-ink-muted)] hover:text-[var(--nb-ink)]'
                }`}
              >
                {UI_COPY.common.korean}
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-[var(--nb-surface)] text-[var(--nb-ink)] shadow-sm'
                    : 'text-[var(--nb-ink-muted)] hover:text-[var(--nb-ink)]'
                }`}
              >
                {UI_COPY.common.english}
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('welcome')}
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--nb-surface-muted)] transition-colors text-left"
            >
              <img
                src={AVATAR_URL}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover shrink-0 border border-[var(--nb-border)]"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[var(--nb-ink)] truncate">{profile.name}</p>
                <p className="text-xs text-[var(--nb-ink-muted)] truncate">
                  {t(UI_COPY.tracks[profile.studyTrack], language)}
                </p>
              </div>
            </button>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Top Bar (Mobile + Desktop Focus Mode restore) */}
        <header
          className={`sticky top-0 z-30 border-b border-[var(--nb-border)] bg-[var(--nb-surface)]/95 backdrop-blur-sm px-4 sm:px-6 h-14 flex items-center justify-between gap-4 ${
            !focusMode ? 'lg:hidden' : ''
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            {focusMode && onToggleFocusMode ? (
              <button
                type="button"
                onClick={onToggleFocusMode}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--nb-border)] text-xs font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)] whitespace-nowrap shrink-0"
              >
                <Menu className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.common.exitFocusMode, language)}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                aria-label={language === 'ko' ? '메뉴 열기' : 'Toggle menu'}
                className="p-2 -ml-2 rounded-lg text-[var(--nb-ink-secondary)] hover:bg-[var(--nb-surface-muted)] lg:hidden"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="text-base font-bold tracking-tight text-[var(--nb-ink)] whitespace-nowrap shrink-0"
            >
              {UI_COPY.brand}
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'ko' ? 'en' : 'ko')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--nb-border)] text-xs font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)] whitespace-nowrap shrink-0"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{language === 'ko' ? 'English' : '한국어'}</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div
              className="fixed inset-0 bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="relative w-72 max-w-[85vw] bg-[var(--nb-surface)] border-r border-[var(--nb-border)] h-full flex flex-col p-4 z-50">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--nb-border)]">
                <span className="text-lg font-bold tracking-tight text-[var(--nb-ink)]">
                  {UI_COPY.brand}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t(UI_COPY.common.close, language)}
                  className="p-2 rounded-lg text-[var(--nb-ink-muted)] hover:bg-[var(--nb-surface-muted)]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map(({ id, icon: Icon }) => {
                  const isActive = activeScreen === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavClick(id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                        isActive
                          ? 'bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]'
                          : 'text-[var(--nb-ink-secondary)] hover:bg-[var(--nb-surface-muted)]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{t(UI_COPY.nav[id], language)}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNavClick('welcome')}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-[var(--nb-ink-secondary)] hover:bg-[var(--nb-surface-muted)] text-left"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  <span>{t(UI_COPY.nav.welcome, language)}</span>
                </button>
              </nav>
            </div>
          </div>
        )}

        {/* Active Screen Content */}
        <main
          id="main-content"
          className={`flex-1 w-full mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-8 pb-20 lg:pb-12 ${
            focusMode ? 'max-w-5xl' : 'max-w-6xl'
          }`}
        >
          {children}
        </main>

        {/* Quiet Prototype Footer */}
        <footer className="hidden lg:block border-t border-[var(--nb-border)] px-10 py-4 text-xs text-[var(--nb-ink-muted)]">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <span>{t(UI_COPY.common.prototypeNotice, language)}</span>
            <button
              type="button"
              onClick={() => handleNavClick('settings')}
              className="hover:text-[var(--nb-ink)] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t(UI_COPY.nav.settings, language)}
            </button>
          </div>
        </footer>

        {/* Compact Mobile Bottom Thumb Navigation (<= 56px height) */}
        <nav
          aria-label={language === 'ko' ? '모바일 하단 메뉴' : 'Mobile bottom navigation'}
          className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 border-t border-[var(--nb-border)] bg-[var(--nb-surface)] flex items-center justify-around px-1"
        >
          {(['dashboard', 'workspace', 'lessons', 'analytics', 'settings'] as ScreenId[]).map((id) => {
            const Icon = NAV_ITEMS.find((item) => item.id === id)?.icon ?? Home;
            const isActive = activeScreen === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-[var(--nb-accent)]' : 'text-[var(--nb-ink-muted)]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-[68px]">{t(UI_COPY.nav[id], language)}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
