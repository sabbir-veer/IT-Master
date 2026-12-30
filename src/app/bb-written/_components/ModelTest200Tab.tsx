'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
  Award,
  Printer,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  MODEL_200_META,
  MODEL_200_SECTIONS,
  Model200SectionKey,
} from '@/data/bb-written/model-test-200';

const SCORES_KEY = 'bb_ad_written_model200_scores_v1';
const SCORES_EVENT = 'bb-ad-written-model200-scores-change';

function subscribeScores(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(SCORES_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(SCORES_EVENT, callback);
  };
}

function getScoresSnapshot(): string {
  try {
    return localStorage.getItem(SCORES_KEY) || '{}';
  } catch {
    return '{}';
  }
}

function getScoresServerSnapshot(): string {
  return '{}';
}

function formatTimer(totalSec: number): string {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function ModelTest200Tab() {
  const [secondsLeft, setSecondsLeft] = useState<number>(MODEL_200_META.durationMinutes * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [filter, setFilter] = useState<Model200SectionKey | 'all'>('all');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const rawScores = useSyncExternalStore(
    subscribeScores,
    getScoresSnapshot,
    getScoresServerSnapshot
  );

  let scores: Record<string, number> = {};
  try {
    scores = JSON.parse(rawScores) as Record<string, number>;
  } catch {
    scores = {};
  }

  const updateScore = (id: string, max: number, raw: string) => {
    const next = { ...scores };
    if (raw === '') {
      delete next[id];
    } else {
      const n = Number(raw);
      if (!Number.isNaN(n)) next[id] = Math.max(0, Math.min(max, n));
    }
    try {
      localStorage.setItem(SCORES_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SCORES_EVENT));
    } catch {
      // ignore
    }
  };

  const resetScores = () => {
    try {
      localStorage.setItem(SCORES_KEY, '{}');
      window.dispatchEvent(new Event(SCORES_EVENT));
    } catch {
      // ignore
    }
  };

  const allQuestions = MODEL_200_SECTIONS.flatMap((s) => s.questions);
  const allRevealed = allQuestions.every((q) => revealed[q.id]);
  const toggleRevealAll = () => {
    if (allRevealed) {
      setRevealed({});
    } else {
      const next: Record<string, boolean> = {};
      for (const q of allQuestions) next[q.id] = true;
      setRevealed(next);
    }
  };

  const subtotals = MODEL_200_SECTIONS.map((s) => ({
    key: s.key,
    label: s.key.toUpperCase(),
    earned: s.questions.reduce((acc, q) => acc + (scores[q.id] ?? 0), 0),
    total: s.totalMarks,
  }));

  const totalEarned = subtotals.reduce((acc, s) => acc + s.earned, 0);
  const gradedCount = Object.keys(scores).length;

  const visibleSections =
    filter === 'all' ? MODEL_200_SECTIONS : MODEL_200_SECTIONS.filter((s) => s.key === filter);

  return (
    <div className="space-y-8">
      {/* Header + Strict 2-Hour Countdown Timer + Self-Scoring */}
      <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/20 p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/30">
              Full Dress Rehearsal • 200 Marks • Strict 2 Hours
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white">{MODEL_200_META.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {MODEL_200_META.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4 sm:min-w-[280px] no-print">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-rose-400" />
                2-Hour Exam Clock
              </span>
              <span className="text-amber-300">120 mins</span>
            </div>
            <div
              className={`mt-2 text-center font-mono text-3xl font-extrabold tracking-wider ${
                secondsLeft < 900 ? 'text-rose-400' : 'text-white'
              }`}
            >
              {formatTimer(secondsLeft)}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Pause' : 'Start'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(MODEL_200_META.durationMinutes * 60);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>

        {/* Self-Scoring Summary */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase">
                  Self-Graded Total ({gradedCount}/{allQuestions.length} scored)
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-2xl font-extrabold text-white">
                    {totalEarned.toFixed(1).replace(/\.0$/, '')} / {MODEL_200_META.totalMarks}
                  </span>
                  {gradedCount > 0 && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        totalEarned >= MODEL_200_META.meritTarget
                          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                          : totalEarned >= MODEL_200_META.passFloor
                            ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                            : 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40'
                      }`}
                    >
                      {totalEarned >= MODEL_200_META.meritTarget ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Top Merit Zone (140+)
                        </>
                      ) : totalEarned >= MODEL_200_META.passFloor ? (
                        <>
                          <AlertCircle className="h-3.5 w-3.5" /> Passing — Push Toward 140+
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-3.5 w-3.5" /> Patch Speed &amp; Weak Domains
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 no-print">
              <button
                type="button"
                onClick={toggleRevealAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/35 bg-teal-500/15 px-3.5 py-2 text-xs font-semibold text-teal-200 hover:bg-teal-500/25"
              >
                {allRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {allRevealed ? 'Hide All Answers' : 'Reveal All Answers'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                <Printer className="h-3.5 w-3.5" /> Print Paper
              </button>
              {gradedCount > 0 && (
                <button
                  type="button"
                  onClick={resetScores}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Clear Scores
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {subtotals.map((s) => (
              <div
                key={s.key}
                className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs"
              >
                <div className="font-semibold text-slate-400">{s.label}</div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {s.earned.toFixed(1).replace(/\.0$/, '')} / {s.total}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Filters */}
      <div className="flex flex-wrap gap-2 no-print">
        {(
          [
            { key: 'all', label: 'Full 200 Marks' },
            { key: 'ict', label: 'ICT (150)' },
            { key: 'focus', label: 'Focus Writing (10)' },
            { key: 'translation', label: 'Translation (10)' },
            { key: 'statistics', label: 'Statistics (10)' },
            { key: 'math', label: 'General Math (20)' },
          ] as { key: Model200SectionKey | 'all'; label: string }[]
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
              filter === t.key
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Questions */}
      <div className="space-y-8">
        {visibleSections.map((sec) => (
          <section
            key={sec.key}
            className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{sec.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{sec.instructions}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300">
                  {sec.totalMarks} Marks
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-amber-300">
                  {sec.recommendedMinutes} mins
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {sec.questions.map((q) => {
                const open = !!revealed[q.id];
                const cur = scores[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 sm:p-5 break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-xs font-bold text-emerald-300">
                          {q.number}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-teal-300">
                          {q.domainTag}
                        </span>
                        <h4 className="text-sm font-bold text-white sm:text-base">{q.title}</h4>
                        <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                          {q.marks} Marks
                        </span>
                      </div>

                      <div className="flex items-center gap-2 no-print">
                        <label className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-400">
                          <span>Score:</span>
                          <input
                            type="number"
                            min={0}
                            max={q.marks}
                            step={0.5}
                            value={cur === undefined ? '' : cur}
                            onChange={(e) => updateScore(q.id, q.marks, e.target.value)}
                            placeholder="—"
                            className="w-12 bg-transparent text-right font-bold text-emerald-300 focus:outline-none"
                          />
                          <span>/{q.marks}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            open
                              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                              : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                          }`}
                        >
                          {open ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> Hide
                            </>
                          ) : (
                            <>
                              <Eye className="h-3.5 w-3.5" /> Model Answer
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                      {q.prompt}
                    </div>

                    {open && (
                      <div className="mt-4 space-y-2.5 border-t border-slate-800 pt-4">
                        <div className="rounded-xl border border-amber-500/25 bg-amber-950/20 px-3.5 py-2 text-xs text-amber-200">
                          <strong>Rubric:</strong> {q.rubric}
                        </div>
                        <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-emerald-500/25 bg-slate-900/90 p-4 font-sans text-xs leading-relaxed text-slate-100 sm:text-sm">
                          {q.modelAnswer}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
