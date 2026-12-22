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
import { MODEL_TEST_META, MODEL_TEST_SECTIONS } from '@/data/bhtpa/model-test';
import { SubjectKey } from '@/data/bhtpa/study-plan';

const SCORES_STORAGE_KEY = 'bhtpa_ap_model_scores_v1';
const SCORES_EVENT = 'bhtpa-ap-model-scores-change';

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
    return localStorage.getItem(SCORES_STORAGE_KEY) || '{}';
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

export default function ModelTestTab() {
  const [durationPreset, setDurationPreset] = useState<number>(MODEL_TEST_META.defaultMinutes);
  const [secondsLeft, setSecondsLeft] = useState<number>(MODEL_TEST_META.defaultMinutes * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [sectionFilter, setSectionFilter] = useState<SubjectKey | 'all'>('all');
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

  const updateScore = (qId: string, maxMarks: number, rawVal: string) => {
    const next = { ...scores };
    if (rawVal === '') {
      delete next[qId];
    } else {
      const parsed = Number(rawVal);
      if (!Number.isNaN(parsed)) {
        next[qId] = Math.max(0, Math.min(maxMarks, parsed));
      }
    }
    try {
      localStorage.setItem(SCORES_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SCORES_EVENT));
    } catch {
      // ignore
    }
  };

  const resetScores = () => {
    try {
      localStorage.setItem(SCORES_STORAGE_KEY, '{}');
      window.dispatchEvent(new Event(SCORES_EVENT));
    } catch {
      // ignore
    }
  };

  const handlePresetChange = (mins: number) => {
    setRunning(false);
    setDurationPreset(mins);
    setSecondsLeft(mins * 60);
  };

  const toggleReveal = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allQuestions = MODEL_TEST_SECTIONS.flatMap((s) => s.questions);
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

  const sectionSubtotals = MODEL_TEST_SECTIONS.map((sec) => {
    const earned = sec.questions.reduce((sum, q) => sum + (scores[q.id] ?? 0), 0);
    return { key: sec.key, title: sec.title, earned, total: sec.totalMarks };
  });

  const totalEarned = sectionSubtotals.reduce((sum, s) => sum + s.earned, 0);
  const gradedCount = Object.keys(scores).length;

  const visibleSections =
    sectionFilter === 'all'
      ? MODEL_TEST_SECTIONS
      : MODEL_TEST_SECTIONS.filter((s) => s.key === sectionFilter);

  return (
    <div className="space-y-8">
      {/* Exam Header + Timer + Self-Scoring Gauge */}
      <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300 ring-1 ring-amber-500/30">
              Full Dress Rehearsal • {MODEL_TEST_META.totalMarks} Marks
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white">{MODEL_TEST_META.title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {MODEL_TEST_META.fallbackNote}
            </p>
          </div>

          {/* Built-in Exam Countdown Timer */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 sm:min-w-[300px] no-print">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase">
                <Clock className="h-3.5 w-3.5 text-emerald-400" />
                Exam Timer
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handlePresetChange(150)}
                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                    durationPreset === 150
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  2.5h
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetChange(180)}
                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                    durationPreset === 180
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  3.0h
                </button>
              </div>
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
                  setSecondsLeft(durationPreset * 60);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Self-Scoring Readiness Dashboard */}
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase">
                  Self-Graded Score ({gradedCount}/{allQuestions.length} questions scored)
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-2xl font-extrabold text-white">
                    {totalEarned.toFixed(1).replace(/\.0$/, '')} / {MODEL_TEST_META.totalMarks}
                  </span>
                  {gradedCount > 0 && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        totalEarned >= MODEL_TEST_META.top8Benchmark
                          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                          : totalEarned >= MODEL_TEST_META.passFloor
                            ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                            : 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-500/40'
                      }`}
                    >
                      {totalEarned >= MODEL_TEST_META.top8Benchmark ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Top-8 Competitive Zone (124+)
                        </>
                      ) : totalEarned >= MODEL_TEST_META.passFloor ? (
                        <>
                          <AlertCircle className="h-3.5 w-3.5" /> Above 50% Pass Floor — Push to 124+
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-3.5 w-3.5" /> Below Pass Floor — Patch Weak Sections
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/25"
              >
                {allRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {allRevealed ? 'Hide All Answers' : 'Reveal All Answers'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Paper
              </button>
              {gradedCount > 0 && (
                <button
                  type="button"
                  onClick={resetScores}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Clear Scores
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {sectionSubtotals.map((s) => (
              <div
                key={s.key}
                className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs"
              >
                <div className="truncate font-semibold text-slate-400">
                  {s.key.toUpperCase()}
                </div>
                <div className="mt-0.5 text-sm font-bold text-white">
                  {s.earned.toFixed(1).replace(/\.0$/, '')} / {s.total}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 no-print">
        {(
          [
            { key: 'all', label: 'All Sections (170 Marks)' },
            { key: 'bangla', label: 'Section A: Bangla (45)' },
            { key: 'english', label: 'Section B: English (45)' },
            { key: 'cse', label: 'Section C: CSE Technical (50)' },
            { key: 'gk', label: 'Section D: GK & BHTPA (30)' },
          ] as { key: SubjectKey | 'all'; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setSectionFilter(tab.key)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              sectionFilter === tab.key
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Model Test Sections & Questions */}
      <div className="space-y-8">
        {visibleSections.map((section) => (
          <section
            key={section.key}
            className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">{section.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{section.instructions}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300 ring-1 ring-emerald-500/30">
                  {section.totalMarks} Marks
                </span>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-slate-300">
                  ~{section.recommendedMinutes} mins
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {section.questions.map((q) => {
                const isOpen = !!revealed[q.id];
                const currentScore = scores[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5 break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-xs font-bold text-indigo-300">
                          {q.number}
                        </span>
                        <h4 className="text-sm font-bold text-white sm:text-base">{q.title}</h4>
                        <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                          {q.marks} Marks
                        </span>
                      </div>

                      {/* Self-Score Input + Reveal Button */}
                      <div className="flex items-center gap-2 no-print">
                        <label className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-400">
                          <span>Score:</span>
                          <input
                            type="number"
                            min={0}
                            max={q.marks}
                            step={0.5}
                            value={currentScore === undefined ? '' : currentScore}
                            onChange={(e) => updateScore(q.id, q.marks, e.target.value)}
                            placeholder="—"
                            className="w-12 bg-transparent text-right font-bold text-emerald-300 focus:outline-none"
                          />
                          <span>/{q.marks}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() => toggleReveal(q.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isOpen
                              ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                              : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                          }`}
                        >
                          {isOpen ? (
                            <>
                              <EyeOff className="h-3.5 w-3.5" /> Hide Answer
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

                    {isOpen && (
                      <div className="mt-4 space-y-2.5 border-t border-slate-800 pt-4">
                        <div className="rounded-xl border border-amber-500/25 bg-amber-950/20 px-3.5 py-2 text-xs text-amber-200">
                          <strong>Marking Rubric:</strong> {q.rubric}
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
