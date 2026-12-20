import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import {
  Language,
  LessonMode,
  LessonModule,
  ModuleProgress,
  TextDensity,
} from '../types';
import { UI_COPY, t } from '../i18n/translations';

interface LessonStageProps {
  module: LessonModule;
  language: Language;
  mode: LessonMode;
  density: TextDensity;
  moduleProgress?: ModuleProgress;
  onModeChange: (mode: LessonMode) => void;
  onDensityChange: (density: TextDensity) => void;
  onModeExplored: (moduleId: string, mode: LessonMode) => void;
  onQuizComplete: (moduleId: string, scorePercent: number) => void;
}

const NEURO_IMG = '/src/assets/images/visual_neuro_network_1797744691282.jpg';

export function LessonStage({
  module,
  language,
  mode,
  density,
  moduleProgress,
  onModeChange,
  onDensityChange,
  onModeExplored,
  onQuizComplete,
}: LessonStageProps) {
  // Visual simulation states
  const [wmItems, setWmItems] = useState(6);
  const [wmChunked, setWmChunked] = useState(false);
  const [srReviews, setSrReviews] = useState(3);
  const [srInterval, setSrInterval] = useState(2);
  const [ecSteps, setEcSteps] = useState(4);
  const [ecChecked, setEcChecked] = useState<number[]>([]);
  const [glossaryOpen, setGlossaryOpen] = useState(true);

  // Audio playback state (browser Web Speech API + visual pacing fallback)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSentence, setActiveSentence] = useState(0);
  const [speechRate, setSpeechRate] = useState(1);
  const [usingFallbackTimer, setUsingFallbackTimer] = useState(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Reset per-module quiz/check states on module change
  useEffect(() => {
    setAnswers({});
    setQuizSubmitted(false);
    setActiveSentence(0);
    setEcChecked([]);
    stopNarration();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.id]);

  // Stop speech when leaving audio mode or changing language
  useEffect(() => {
    stopNarration();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, language]);

  useEffect(() => {
    return () => {
      stopNarration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const stopNarration = () => {
    isPlayingRef.current = false;
    clearFallbackTimer();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synth cancellation errors
      }
    }
    setIsPlaying(false);
    setIsPaused(false);
  };

  const speakSentence = (index: number) => {
    const sentences = module.audio.sentences;
    if (index >= sentences.length) {
      stopNarration();
      setActiveSentence(0);
      return;
    }

    setActiveSentence(index);
    const text = t(sentences[index], language);

    const canUseSpeech =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof window.SpeechSynthesisUtterance !== 'undefined';

    if (!canUseSpeech) {
      setUsingFallbackTimer(true);
      const delayMs = Math.max(1800, Math.round((text.length * 65) / speechRate));
      fallbackTimerRef.current = window.setTimeout(() => {
        if (isPlayingRef.current) {
          speakSentence(index + 1);
        }
      }, delayMs);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'ko' ? 'ko-KR' : 'en-US';
      utterance.rate = speechRate;

      const voices = window.speechSynthesis.getVoices();
      const matched = voices.find((v) =>
        language === 'ko' ? v.lang.toLowerCase().startsWith('ko') : v.lang.toLowerCase().startsWith('en')
      );
      if (matched) utterance.voice = matched;

      let settled = false;
      utterance.onend = () => {
        if (settled) return;
        settled = true;
        if (isPlayingRef.current) {
          speakSentence(index + 1);
        }
      };
      utterance.onerror = () => {
        if (settled) return;
        settled = true;
        if (!isPlayingRef.current) return;
        setUsingFallbackTimer(true);
        const delayMs = Math.max(2000, Math.round((text.length * 60) / speechRate));
        fallbackTimerRef.current = window.setTimeout(() => {
          if (isPlayingRef.current) speakSentence(index + 1);
        }, delayMs);
      };

      setUsingFallbackTimer(false);
      window.speechSynthesis.speak(utterance);

      // Safety fallback if headless/sandbox speech never triggers onend
      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        if (!settled && isPlayingRef.current && !window.speechSynthesis.speaking) {
          settled = true;
          setUsingFallbackTimer(true);
          speakSentence(index + 1);
        }
      }, 1500);
    } catch {
      setUsingFallbackTimer(true);
      const delayMs = Math.max(2000, Math.round((text.length * 65) / speechRate));
      fallbackTimerRef.current = window.setTimeout(() => {
        if (isPlayingRef.current) speakSentence(index + 1);
      }, delayMs);
    }
  };

  const handlePlayAudio = (startIndex = activeSentence) => {
    onModeExplored(module.id, 'audio');
    if (isPaused && typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }
    isPlayingRef.current = true;
    setIsPlaying(true);
    setIsPaused(false);
    speakSentence(startIndex);
  };

  const handlePauseAudio = () => {
    isPlayingRef.current = false;
    clearFallbackTimer();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // Ignore
      }
    }
    setIsPlaying(false);
    setIsPaused(true);
  };

  const handleSelectMode = (nextMode: LessonMode) => {
    onModeChange(nextMode);
    onModeExplored(module.id, nextMode);
  };

  // Quiz calculations
  const quizScore = useMemo(() => {
    const correct = module.quiz.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    return Math.round((correct / module.quiz.length) * 100);
  }, [answers, module.quiz]);

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onQuizComplete(module.id, quizScore);
  };

  // Spaced repetition curve points (SVG coordinate space 520x200)
  const srChart = useMemo(() => {
    const w = 520;
    const h = 180;
    const padL = 44;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxDay = 14;

    const singlePts: string[] = [];
    const spacedPts: string[] = [];
    const reviewDays: number[] = [];
    for (let r = 1; r <= srReviews; r++) {
      const day = Math.min(maxDay - 0.5, r * srInterval);
      if (day <= maxDay) reviewDays.push(day);
    }

    for (let i = 0; i <= 56; i++) {
      const day = (i / 56) * maxDay;
      const x = padL + (day / maxDay) * plotW;

      // Single study exponential forgetting
      const singleVal = Math.max(12, Math.round(100 * Math.exp(-day / 3.2)));
      const sy = padT + (1 - singleVal / 100) * plotH;
      singlePts.push(`${x.toFixed(1)},${sy.toFixed(1)}`);

      // Spaced review boosts retention and increases stability constant
      let stability = 3.2;
      let lastResetDay = 0;
      for (const rd of reviewDays) {
        if (day >= rd) {
          lastResetDay = rd;
          stability *= 1.85;
        }
      }
      const elapsed = day - lastResetDay;
      const spacedVal = Math.min(98, Math.max(20, Math.round(97 * Math.exp(-elapsed / stability))));
      const ry = padT + (1 - spacedVal / 100) * plotH;
      spacedPts.push(`${x.toFixed(1)},${ry.toFixed(1)}`);
    }

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      singlePath: `M ${singlePts.join(' L ')}`,
      spacedPath: `M ${spacedPts.join(' L ')}`,
      reviewDays,
      maxDay,
    };
  }, [srReviews, srInterval]);

  // Working memory buffer math
  const effectiveSlots = wmChunked ? Math.ceil(wmItems / 2.2) : wmItems;
  const maxSlots = 5;
  const wmLoadState: 'calm' | 'near' | 'over' =
    effectiveSlots <= 3 ? 'calm' : effectiveSlots <= 5 ? 'near' : 'over';

  const modeTabs: { id: LessonMode; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'visual', icon: Eye },
    { id: 'written', icon: BookOpen },
    { id: 'audio', icon: Headphones },
  ];

  const completedModes = moduleProgress?.completedModes ?? [];

  return (
    <div className="space-y-6">
      {/* Mode Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--nb-border)]">
        <div
          role="tablist"
          aria-label={language === 'ko' ? '학습 모드 선택' : 'Select lesson mode'}
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl bg-[var(--nb-surface-muted)]"
        >
          {modeTabs.map(({ id, icon: Icon }) => {
            const active = mode === id;
            const explored = completedModes.includes(id);
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectMode(id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[var(--nb-surface)] text-[var(--nb-accent)] shadow-sm'
                    : 'text-[var(--nb-ink-secondary)] hover:text-[var(--nb-ink)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{t(UI_COPY.lessons.modeTabs[id], language)}</span>
                {explored && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-[var(--nb-positive)] shrink-0"
                    aria-label={t(UI_COPY.common.completed, language)}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="text-xs text-[var(--nb-ink-muted)] flex items-center gap-2">
          <span>{t(module.category, language)}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {module.estimatedMinutes} {t(UI_COPY.common.minutes, language)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{t(module.difficulty, language)}</span>
        </div>
      </div>

      {/* Mode 1: VISUAL INTERACTIVE STAGE */}
      {mode === 'visual' && (
        <section
          aria-label={t(UI_COPY.lessons.modeTabs.visual, language)}
          className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-7 space-y-6"
        >
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-semibold text-[var(--nb-ink)]">
              {t(module.visualConfig.caption, language)}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--nb-ink-muted)]">
              {t(module.visualConfig.interactionHint, language)}
            </p>
          </div>

          {/* Simulation A: Working Memory Buffer */}
          {module.visualConfig.type === 'working_memory' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-canvas)] p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.lessons.visualSim.wm.slotsUsed, language)}:{' '}
                    <span className="font-mono-data font-semibold">
                      {effectiveSlots} / {maxSlots}
                    </span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      wmLoadState === 'calm'
                        ? 'text-[var(--nb-positive)]'
                        : wmLoadState === 'near'
                          ? 'text-[var(--nb-caution)]'
                          : 'text-[var(--nb-alert)]'
                    }`}
                  >
                    {wmLoadState === 'calm' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {wmLoadState === 'calm'
                        ? t(UI_COPY.lessons.visualSim.wm.stateCalm, language)
                        : wmLoadState === 'near'
                          ? t(UI_COPY.lessons.visualSim.wm.stateNear, language)
                          : t(UI_COPY.lessons.visualSim.wm.stateOver, language)}
                    </span>
                  </span>
                </div>

                {/* Visual Buffer Slots Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {Array.from({ length: maxSlots }).map((_, idx) => {
                    const filled = idx < effectiveSlots;
                    return (
                      <div
                        key={idx}
                        className={`min-h-[84px] rounded-lg border p-3 flex flex-col justify-between transition-colors ${
                          filled
                            ? wmLoadState === 'over'
                              ? 'border-[var(--nb-alert)] bg-[var(--nb-alert-soft)]'
                              : wmLoadState === 'near'
                                ? 'border-[var(--nb-caution)] bg-[var(--nb-caution-soft)]'
                                : 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)]'
                            : 'border-dashed border-[var(--nb-border-strong)] bg-[var(--nb-surface)]'
                        }`}
                      >
                        <span className="font-mono-data text-[11px] text-[var(--nb-ink-muted)]">
                          0{idx + 1}
                        </span>
                        <span className="text-xs font-medium text-[var(--nb-ink)]">
                          {filled
                            ? wmChunked
                              ? language === 'ko'
                                ? '의미 묶음'
                                : 'Chunk'
                              : language === 'ko'
                                ? '낱개 항목'
                                : 'Item'
                            : language === 'ko'
                              ? '여유'
                              : 'Free'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {effectiveSlots > maxSlots && (
                  <p className="text-xs font-medium text-[var(--nb-alert)]">
                    {language === 'ko'
                      ? `초과 항목 ${effectiveSlots - maxSlots}개가 작업기억 밖으로 밀려나 누락될 수 있습니다.`
                      : `${effectiveSlots - maxSlots} item(s) exceed active capacity and risk being dropped.`}
                  </p>
                )}

                <p className="text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                  {t(UI_COPY.lessons.visualSim.wm.tip, language)}
                </p>
                <p className="text-xs text-[var(--nb-ink-muted)] border-t border-[var(--nb-border)] pt-3 leading-relaxed">
                  {t(UI_COPY.lessons.visualSim.wm.modelNote, language)}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="wm-slider" className="font-medium text-[var(--nb-ink)]">
                      {t(UI_COPY.lessons.visualSim.wm.itemsLabel, language)}
                    </label>
                    <span className="font-mono-data font-semibold text-[var(--nb-accent)]">
                      {wmItems}
                    </span>
                  </div>
                  <input
                    id="wm-slider"
                    type="range"
                    min={2}
                    max={9}
                    step={1}
                    value={wmItems}
                    onChange={(e) => setWmItems(Number(e.target.value))}
                    className="nb-slider w-full"
                  />
                </div>

                <div className="space-y-2">
                  <span className="block text-sm font-medium text-[var(--nb-ink)]">
                    {t(UI_COPY.lessons.visualSim.wm.chunkingToggle, language)}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setWmChunked(false)}
                      aria-pressed={!wmChunked}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                        !wmChunked
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                      }`}
                    >
                      {t(UI_COPY.lessons.visualSim.wm.off, language)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setWmChunked(true)}
                      aria-pressed={wmChunked}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium transition-colors ${
                        wmChunked
                          ? 'border-[var(--nb-accent)] bg-[var(--nb-accent)] text-[var(--nb-accent-ink)]'
                          : 'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)]'
                      }`}
                    >
                      {t(UI_COPY.lessons.visualSim.wm.on, language)}
                    </button>
                  </div>
                </div>

                <div className="rounded-lg overflow-hidden border border-[var(--nb-border)] bg-[var(--nb-surface-muted)]">
                  <img
                    src={NEURO_IMG}
                    alt={language === 'ko' ? '신경망 연결 구조 일러스트' : 'Neural pathway editorial illustration'}
                    referrerPolicy="no-referrer"
                    className="w-full h-32 object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Simulation B: Spaced Repetition Curve */}
          {module.visualConfig.type === 'spaced_repetition' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-canvas)] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--nb-ink-secondary)]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-0.5 bg-[var(--nb-accent)] inline-block" />
                    {t(UI_COPY.lessons.visualSim.sr.withReview, language)}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-0.5 border-t border-dashed border-[var(--nb-ink-muted)] inline-block" />
                    {t(UI_COPY.lessons.visualSim.sr.noReview, language)}
                  </span>
                </div>

                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${srChart.w} ${srChart.h}`}
                    className="w-full h-auto min-w-[320px]"
                    role="img"
                    aria-label={t(module.visualConfig.caption, language)}
                  >
                    {[0, 25, 50, 75, 100].map((val) => {
                      const y = srChart.padT + (1 - val / 100) * srChart.plotH;
                      return (
                        <g key={val}>
                          <line
                            x1={srChart.padL}
                            y1={y}
                            x2={srChart.w - srChart.padR}
                            y2={y}
                            stroke="var(--nb-border)"
                            strokeWidth="1"
                          />
                          <text
                            x={srChart.padL - 8}
                            y={y + 4}
                            textAnchor="end"
                            fontSize="10"
                            fill="var(--nb-ink-muted)"
                            className="font-mono-data"
                          >
                            {val}%
                          </text>
                        </g>
                      );
                    })}
                    {[0, 3, 7, 10, 14].map((day) => {
                      const x = srChart.padL + (day / srChart.maxDay) * srChart.plotW;
                      return (
                        <text
                          key={day}
                          x={x}
                          y={srChart.h - 10}
                          textAnchor="middle"
                          fontSize="10"
                          fill="var(--nb-ink-muted)"
                          className="font-mono-data"
                        >
                          D{day}
                        </text>
                      );
                    })}
                    <path
                      d={srChart.singlePath}
                      fill="none"
                      stroke="var(--nb-ink-muted)"
                      strokeWidth="1.75"
                      strokeDasharray="4 4"
                    />
                    <path
                      d={srChart.spacedPath}
                      fill="none"
                      stroke="var(--nb-accent)"
                      strokeWidth="2.5"
                    />
                    {srChart.reviewDays.map((day) => {
                      const x = srChart.padL + (day / srChart.maxDay) * srChart.plotW;
                      return (
                        <circle
                          key={day}
                          cx={x}
                          cy={srChart.padT + 4}
                          r="3.5"
                          fill="var(--nb-accent)"
                        />
                      );
                    })}
                  </svg>
                </div>
                <p className="text-xs text-[var(--nb-ink-muted)]">
                  {t(UI_COPY.lessons.visualSim.sr.note, language)}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="sr-reviews" className="font-medium text-[var(--nb-ink)]">
                      {t(UI_COPY.lessons.visualSim.sr.reviewLabel, language)}
                    </label>
                    <span className="font-mono-data font-semibold text-[var(--nb-accent)]">
                      {srReviews}
                    </span>
                  </div>
                  <input
                    id="sr-reviews"
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={srReviews}
                    onChange={(e) => setSrReviews(Number(e.target.value))}
                    className="nb-slider w-full"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="sr-interval" className="font-medium text-[var(--nb-ink)]">
                      {t(UI_COPY.lessons.visualSim.sr.intervalLabel, language)}
                    </label>
                    <span className="font-mono-data font-semibold text-[var(--nb-accent)]">
                      {srInterval}
                    </span>
                  </div>
                  <input
                    id="sr-interval"
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={srInterval}
                    onChange={(e) => setSrInterval(Number(e.target.value))}
                    className="nb-slider w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Simulation C: Task Chunking Breakdown */}
          {module.visualConfig.type === 'task_chunking' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-canvas)] p-5 space-y-4">
                <p className="text-sm font-semibold text-[var(--nb-ink)]">
                  {t(UI_COPY.lessons.visualSim.ec.startTask, language)}
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--nb-ink-secondary)]">
                      {t(UI_COPY.lessons.visualSim.ec.overwhelm, language)}
                    </span>
                    <span className="font-mono-data font-medium text-[var(--nb-alert)]">100%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[var(--nb-surface-muted)] overflow-hidden">
                    <div className="h-full bg-[var(--nb-alert)] w-full" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--nb-ink-secondary)]">
                      {t(UI_COPY.lessons.visualSim.ec.manageable, language)}
                    </span>
                    <span className="font-mono-data font-medium text-[var(--nb-positive)]">
                      {Math.round(100 / ecSteps)}%
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[var(--nb-surface-muted)] overflow-hidden">
                    <div
                      className="h-full bg-[var(--nb-positive)] transition-all"
                      style={{ width: `${Math.max(12, Math.round(100 / ecSteps))}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {UI_COPY.lessons.visualSim.ec.stepsList.slice(0, ecSteps).map((stepItem, idx) => {
                    const checked = ecChecked.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setEcChecked((prev) =>
                            prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                          )
                        }
                        className={`p-3 rounded-lg border text-left flex items-center gap-2.5 text-xs transition-colors ${
                          checked
                            ? 'border-[var(--nb-positive)] bg-[var(--nb-positive-soft)] text-[var(--nb-ink)]'
                            : 'border-[var(--nb-border)] bg-[var(--nb-surface)] text-[var(--nb-ink-secondary)]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            checked ? 'text-[var(--nb-positive)]' : 'text-[var(--nb-border-strong)]'
                          }`}
                        />
                        <span className={checked ? 'line-through' : ''}>
                          {idx + 1}. {t(stepItem, language)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="ec-slider" className="font-medium text-[var(--nb-ink)]">
                      {t(UI_COPY.lessons.visualSim.ec.depthLabel, language)}
                    </label>
                    <span className="font-mono-data font-semibold text-[var(--nb-accent)]">
                      {ecSteps}
                    </span>
                  </div>
                  <input
                    id="ec-slider"
                    type="range"
                    min={1}
                    max={8}
                    step={1}
                    value={ecSteps}
                    onChange={(e) => setEcSteps(Number(e.target.value))}
                    className="nb-slider w-full"
                  />
                </div>
                <p className="text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                  {language === 'ko'
                    ? '각 단계를 클릭해 완료 표시를 눌러 보세요. 목표를 쪼갤수록 회당 부담이 감소합니다.'
                    : 'Click each step to check it off. Dividing a big goal sharply lowers friction per action.'}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Mode 2: WRITTEN ADAPTIVE STAGE */}
      {mode === 'written' && (
        <section
          aria-label={t(UI_COPY.lessons.modeTabs.written, language)}
          className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--nb-border)]">
            <span className="text-sm font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.lessons.densityLabel, language)}
            </span>
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--nb-surface-muted)] self-start sm:self-auto">
              {(
                [
                  { id: 'full', label: UI_COPY.lessons.densityFull },
                  { id: 'chunked', label: UI_COPY.lessons.densityChunked },
                  { id: 'summary', label: UI_COPY.lessons.densitySummary },
                ] as { id: TextDensity; label: { ko: string; en: string } }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onDensityChange(item.id)}
                  aria-pressed={density === item.id}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    density === item.id
                      ? 'bg-[var(--nb-surface)] text-[var(--nb-accent)] shadow-sm'
                      : 'text-[var(--nb-ink-muted)] hover:text-[var(--nb-ink)]'
                  }`}
                >
                  {t(item.label, language)}
                </button>
              ))}
            </div>
          </div>

          {density === 'full' && (
            <div className="nb-reading-measure space-y-5 text-[1rem] text-[var(--nb-ink-secondary)]">
              {module.written.fullParagraphs.map((para, idx) => (
                <p key={idx}>{t(para, language)}</p>
              ))}
            </div>
          )}

          {density === 'chunked' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {module.written.chunkedSteps.map((stepItem, idx) => (
                <article
                  key={idx}
                  className="p-5 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-canvas)] space-y-2"
                >
                  <h4 className="text-sm font-semibold text-[var(--nb-ink)]">
                    {t(stepItem.title, language)}
                  </h4>
                  <p className="text-sm text-[var(--nb-ink-secondary)] leading-relaxed">
                    {t(stepItem.body, language)}
                  </p>
                </article>
              ))}
            </div>
          )}

          {density === 'summary' && (
            <ul className="space-y-3 nb-reading-measure">
              {module.written.summaryBullets.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-4 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-canvas)] text-sm text-[var(--nb-ink)]"
                >
                  <span className="font-mono-data text-xs font-semibold text-[var(--nb-accent)] mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{t(bullet, language)}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Collapsible Key Glossary */}
          <div className="border-t border-[var(--nb-border)] pt-4 space-y-3">
            <button
              type="button"
              onClick={() => setGlossaryOpen((prev) => !prev)}
              aria-expanded={glossaryOpen}
              className="flex items-center justify-between w-full text-left text-sm font-semibold text-[var(--nb-ink)]"
            >
              <span>{t(UI_COPY.lessons.glossaryTitle, language)}</span>
              {glossaryOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            {glossaryOpen && (
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                {module.written.glossary.map((g, idx) => (
                  <div key={idx} className="space-y-1">
                    <dt className="text-xs font-semibold text-[var(--nb-accent)]">
                      {t(g.term, language)}
                    </dt>
                    <dd className="text-xs text-[var(--nb-ink-secondary)] leading-relaxed">
                      {t(g.definition, language)}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {/* Mode 3: AUDIO-FRIENDLY SYNCHRONIZED NARRATION */}
      {mode === 'audio' && (
        <section
          aria-label={t(UI_COPY.lessons.modeTabs.audio, language)}
          className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <p className="text-sm text-[var(--nb-ink-secondary)]">{t(module.audio.intro, language)}</p>
            <p className="text-xs text-[var(--nb-ink-muted)]">
              {t(UI_COPY.lessons.audioControls.clickHint, language)}
            </p>
          </div>

          {/* Playback Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-[var(--nb-border)] bg-[var(--nb-canvas)]">
            <div className="flex items-center gap-2">
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => handlePlayAudio(activeSentence)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors"
                >
                  <Play className="w-4 h-4" />
                  <span>{t(UI_COPY.lessons.audioControls.play, language)}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePauseAudio}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium transition-colors"
                >
                  <Pause className="w-4 h-4" />
                  <span>{t(UI_COPY.lessons.audioControls.pause, language)}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  stopNarration();
                  setActiveSentence(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--nb-border)] bg-[var(--nb-surface)] text-xs font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)]"
              >
                <Square className="w-3.5 h-3.5" />
                <span>{t(UI_COPY.lessons.audioControls.stop, language)}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <label htmlFor="audio-rate" className="text-[var(--nb-ink-secondary)] font-medium whitespace-nowrap">
                {t(UI_COPY.lessons.audioControls.speed, language)}
              </label>
              <input
                id="audio-rate"
                type="range"
                min={0.75}
                max={1.5}
                step={0.15}
                value={speechRate}
                onChange={(e) => setSpeechRate(Number(e.target.value))}
                className="nb-slider w-24"
              />
              <span className="font-mono-data font-semibold text-[var(--nb-ink)] w-10 text-right">
                {speechRate.toFixed(2)}x
              </span>
            </div>
          </div>

          {usingFallbackTimer && (
            <p className="text-xs text-[var(--nb-caution)] bg-[var(--nb-caution-soft)] px-4 py-2.5 rounded-lg">
              {t(UI_COPY.lessons.audioControls.fallbackNote, language)}
            </p>
          )}

          {/* Synchronized Interactive Transcript */}
          <div className="space-y-2.5">
            {module.audio.sentences.map((sentence, idx) => {
              const isCurrent = activeSentence === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePlayAudio(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                    isCurrent
                      ? 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-ink)]'
                      : 'border-[var(--nb-border)] bg-[var(--nb-surface)] text-[var(--nb-ink-secondary)] hover:bg-[var(--nb-surface-muted)]'
                  }`}
                >
                  <span className="font-mono-data text-xs text-[var(--nb-ink-muted)] mt-1 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed">{t(sentence, language)}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Interactive Quick Knowledge Check */}
      <section className="rounded-xl border border-[var(--nb-border)] bg-[var(--nb-surface)] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[var(--nb-border)]">
          <div>
            <h3 className="text-base font-semibold text-[var(--nb-ink)]">
              {t(UI_COPY.lessons.quiz.title, language)}
            </h3>
            <p className="text-xs text-[var(--nb-ink-muted)] mt-0.5">
              {t(UI_COPY.lessons.quiz.subtitle, language)}
            </p>
          </div>
          {quizSubmitted && (
            <div className="text-sm font-semibold text-[var(--nb-accent)] font-mono-data">
              {t(UI_COPY.lessons.quiz.scoreLabel, language)}: {quizScore}%
            </div>
          )}
        </div>

        <div className="space-y-5">
          {module.quiz.map((q, qIdx) => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correctIndex;
            return (
              <div key={q.id} className="space-y-2.5">
                <p className="text-sm font-medium text-[var(--nb-ink)]">
                  {qIdx + 1}. {t(q.prompt, language)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const chosen = selected === optIdx;
                    let cls =
                      'border-[var(--nb-border)] bg-[var(--nb-canvas)] text-[var(--nb-ink-secondary)] hover:border-[var(--nb-border-strong)]';
                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        cls = 'border-[var(--nb-positive)] bg-[var(--nb-positive-soft)] text-[var(--nb-ink)]';
                      } else if (chosen) {
                        cls = 'border-[var(--nb-alert)] bg-[var(--nb-alert-soft)] text-[var(--nb-ink)]';
                      }
                    } else if (chosen) {
                      cls = 'border-[var(--nb-accent)] bg-[var(--nb-accent-soft)] text-[var(--nb-accent)]';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`p-3 rounded-lg border text-xs sm:text-sm text-left transition-colors ${cls}`}
                      >
                        {t(opt, language)}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="text-xs text-[var(--nb-ink-secondary)] pt-1">
                    <span className="font-semibold">
                      {isCorrect
                        ? t(UI_COPY.lessons.quiz.correct, language)
                        : t(UI_COPY.lessons.quiz.review, language)}
                      :
                    </span>{' '}
                    {t(q.explanation, language)}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-2">
          {!quizSubmitted ? (
            <button
              type="button"
              disabled={Object.keys(answers).length < module.quiz.length}
              onClick={handleSubmitQuiz}
              className="px-5 py-2.5 rounded-lg bg-[var(--nb-accent)] hover:bg-[var(--nb-accent-hover)] text-[var(--nb-accent-ink)] text-sm font-medium disabled:opacity-40 transition-colors"
            >
              {t(UI_COPY.lessons.quiz.submit, language)}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setQuizSubmitted(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--nb-border)] text-sm font-medium text-[var(--nb-ink)] hover:bg-[var(--nb-surface-muted)]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t(UI_COPY.lessons.quiz.retry, language)}</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
