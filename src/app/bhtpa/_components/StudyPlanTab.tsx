'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Ban,
  Sparkles,
  Target,
  Zap,
  ArrowRight,
  Calendar,
  Award,
  RotateCcw,
  FileSpreadsheet,
  FileText,
  BookOpenText,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  MARKS_SCENARIOS,
  BUET_2019_QUESTIONS,
  BUET_WRITING_RULES,
  SUBJECT_GUIDES,
  TEN_DAY_PLAN,
  SubjectKey,
} from '@/data/bhtpa/study-plan';
import { DAILY_ANSWERS } from '@/data/bhtpa/daily-answers';

export const BHTPA_TASKS_STORAGE_KEY = 'bhtpa_ap_10day_tasks_v1';
export const BHTPA_TASKS_EVENT = 'bhtpa-ap-10day-tasks-change';

export function subscribeTasks(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(BHTPA_TASKS_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(BHTPA_TASKS_EVENT, callback);
  };
}

export function getTasksSnapshot(): string {
  try {
    return localStorage.getItem(BHTPA_TASKS_STORAGE_KEY) || '{}';
  } catch {
    return '{}';
  }
}

export function getTasksServerSnapshot(): string {
  return '{}';
}

interface StudyPlanTabProps {
  onJumpTab: (tab: 'cheat-sheet' | 'model-test') => void;
}

export default function StudyPlanTab({ onJumpTab }: StudyPlanTabProps) {
  const [selectedSubject, setSelectedSubject] = useState<SubjectKey>('cse');
  const [selectedDay, setSelectedDay] = useState<number | 'all'>('all');
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const toggleAnswer = (taskId: string) => {
    setOpenAnswers((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const toggleDayAnswers = (taskIds: string[]) => {
    const allOpen = taskIds.every((id) => openAnswers[id]);
    setOpenAnswers((prev) => {
      const next = { ...prev };
      for (const id of taskIds) {
        next[id] = !allOpen;
      }
      return next;
    });
  };

  const rawChecked = useSyncExternalStore(
    subscribeTasks,
    getTasksSnapshot,
    getTasksServerSnapshot
  );

  let checkedMap: Record<string, boolean> = {};
  try {
    checkedMap = JSON.parse(rawChecked) as Record<string, boolean>;
  } catch {
    checkedMap = {};
  }

  const toggleTask = (taskId: string) => {
    const next = { ...checkedMap, [taskId]: !checkedMap[taskId] };
    try {
      localStorage.setItem(BHTPA_TASKS_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(BHTPA_TASKS_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const resetAllTasks = () => {
    try {
      localStorage.setItem(BHTPA_TASKS_STORAGE_KEY, '{}');
      window.dispatchEvent(new Event(BHTPA_TASKS_EVENT));
    } catch {
      // ignore
    }
  };

  const activeGuide = SUBJECT_GUIDES.find((g) => g.key === selectedSubject) || SUBJECT_GUIDES[0];
  const visibleDays =
    selectedDay === 'all' ? TEN_DAY_PLAN : TEN_DAY_PLAN.filter((d) => d.day === selectedDay);

  const totalTasks = TEN_DAY_PLAN.reduce((sum, d) => sum + d.tasks.length, 0);
  const doneTasks = TEN_DAY_PLAN.reduce(
    (sum, d) => sum + d.tasks.filter((t) => checkedMap[t.id]).length,
    0
  );

  const subjectBadgeColor = (s: SubjectKey) => {
    if (s === 'cse') return 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30';
    if (s === 'bangla') return 'bg-amber-500/15 text-amber-300 ring-amber-500/30';
    if (s === 'english') return 'bg-blue-500/15 text-blue-300 ring-blue-500/30';
    return 'bg-purple-500/15 text-purple-300 ring-purple-500/30';
  };

  return (
    <div className="space-y-12">
      {/* 1. MARKS BLUEPRINT & 70.6% NON-CSE WARNING */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-400 uppercase">
              <Target className="h-4 w-4" />
              Marks Blueprint &amp; Strategy
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Expected Marks Distribution &amp; Top-8 Score Strategy
            </h2>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-amber-500/35 bg-amber-950/20 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div className="text-xs leading-relaxed text-amber-100/90 sm:text-sm">
              <strong className="text-amber-300">The #1 Trap Eliminating CSE Candidates (8 Seats Only):</strong>{' '}
              In the circular&apos;s 170-mark pattern,{' '}
              <strong className="text-white">Bangla (45) + English (45) + GK (30) = 120 marks (70.6% of the paper)</strong>,
              while CSE Technical is <strong className="text-white">50 marks (29.4%)</strong>. Your CSE base is already warm
              from Dec 11 BB AD (ICT)—win a top-8 seat by locking down{' '}
              <strong className="text-emerald-300">40+/50 CSE</strong> AND{' '}
              <strong className="text-amber-300">84+/120 across Bangla, English &amp; GK</strong> (Total <strong>124+/170</strong>).
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {MARKS_SCENARIOS.map((sc, idx) => (
            <div
              key={sc.name}
              className={`rounded-2xl border p-5 ${
                idx === 0
                  ? 'border-emerald-500/35 bg-slate-900/80'
                  : 'border-slate-800 bg-slate-900/50'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">{sc.name}</h3>
                <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300 ring-1 ring-indigo-500/30">
                  {sc.badge}
                </span>
              </div>
              <div className="mt-1.5 text-xs text-slate-400">
                Total Written: <strong className="text-white">{sc.total} Marks</strong> • Duration:{' '}
                <strong className="text-slate-200">{sc.duration}</strong> • Viva:{' '}
                <strong className="text-slate-200">{sc.viva} Marks</strong>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950/70 text-slate-400 uppercase">
                    <tr>
                      <th className="px-3 py-2">Subject</th>
                      <th className="px-3 py-2 text-center">Marks</th>
                      <th className="px-3 py-2 text-center">Share</th>
                      <th className="px-3 py-2 text-right">Target</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {sc.breakdown.map((b) => (
                      <tr key={b.label}>
                        <td className="px-3 py-2 font-medium text-slate-200">{b.label}</td>
                        <td className="px-3 py-2 text-center font-bold text-white">{b.marks}</td>
                        <td className="px-3 py-2 text-center text-slate-400">{b.pct}</td>
                        <td className="px-3 py-2 text-right font-semibold text-emerald-400">
                          {b.target}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">{sc.note}</p>
            </div>
          ))}
        </div>

        {/* BUET Answer Presentation Rules */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BUET_WRITING_RULES.map((rule) => (
            <div
              key={rule.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <Award className="h-4 w-4 shrink-0" />
                {rule.title}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{rule.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. AUDIT OF 2019 BUET PAPER + BOOK ERROR CORRECTIONS */}
      <section>
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-rose-400 uppercase">
            <AlertTriangle className="h-4 w-4" />
            Previous Paper Intelligence (01.10.2019 • Exam Taker: BUET)
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            BHTPA 2019 CSE Questions &amp; Textbook Error Alerts
          </h2>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            4 of 7 questions were AI/ML/Emerging Tech and 3 of 7 were Cyber Security/Cryptography (~7 marks each = 50 marks).
            Watch out for the two printed errors flagged in red below!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {BUET_2019_QUESTIONS.map((q) => (
            <div
              key={q.number}
              className={`rounded-2xl border p-4 ${
                q.bookCorrection
                  ? 'border-rose-500/45 bg-rose-950/15'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold text-emerald-400">
                  2019 Q{q.number}
                </span>
                <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                  {q.category}
                </span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-white">{q.question}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{q.styleSignal}</p>
              {q.bookCorrection && (
                <div className="mt-2.5 rounded-xl border border-rose-500/40 bg-rose-950/40 p-2.5 text-xs font-medium text-rose-200">
                  {q.bookCorrection}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 3. SUBJECT-BY-SUBJECT MASTER GUIDE: WHAT TO READ, CASES, WHAT TO SKIP */}
      <section>
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-indigo-400 uppercase">
            <BookOpen className="h-4 w-4" />
            Complete Subject-by-Subject Study Guide
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            What to Read, Important Written Cases &amp; What to Skip
          </h2>
        </div>

        {/* Subject Selector Pills */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 no-print">
          {SUBJECT_GUIDES.map((g) => {
            const active = g.key === selectedSubject;
            return (
              <button
                key={g.key}
                type="button"
                onClick={() => setSelectedSubject(g.key)}
                className={`rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-emerald-500/50 bg-emerald-500/10 ring-1 ring-emerald-500/30'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{g.title.split(' ')[0]}</span>
                  <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300">
                    {g.marks}m
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-400">
                  Target: <strong className="text-slate-200">{g.targetMarks}+</strong> ({g.sharePct})
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Subject Guide Card */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-5">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-white">{activeGuide.title}</h3>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/30">
                  {activeGuide.marks} Marks ({activeGuide.sharePct})
                </span>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-300 ring-1 ring-amber-500/30">
                  Target: {activeGuide.targetMarks}+ / {activeGuide.marks}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{activeGuide.overview}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-xs">
              <div className="text-slate-400">Recommended Daily Time</div>
              <div className="mt-0.5 font-bold text-white">{activeGuide.dailyTime}</div>
            </div>
          </div>

          {/* A. WHAT TO READ (IMPORTANT TOPICS & EXPECTED QUESTIONS) */}
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-sm font-bold tracking-wider text-emerald-400 uppercase">
              <Sparkles className="h-4 w-4" />
              What to Read — High-Probability Topics &amp; Written Questions
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {activeGuide.mustRead.map((item) => {
                const prioCls =
                  item.priority === 'S-Tier'
                    ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/35'
                    : item.priority === 'A-Tier'
                      ? 'bg-blue-500/15 text-blue-300 ring-blue-500/35'
                      : 'bg-slate-800 text-slate-300 ring-slate-700';
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-sm font-bold text-white">{item.title}</h5>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${prioCls}`}
                      >
                        {item.priority}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
                      {item.expectedQuestions.map((eq, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{eq}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 rounded-lg bg-slate-900/90 px-3 py-2 text-[11px] text-amber-200/90">
                      <strong>Tip:</strong> {item.studyTip}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* B. IMPORTANT WRITTEN CASES & SCENARIOS */}
          <div className="mt-7">
            <h4 className="flex items-center gap-2 text-sm font-bold tracking-wider text-indigo-400 uppercase">
              <ClipboardCheck className="h-4 w-4" />
              Must-Practice Written Cases &amp; Frameworks
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3.5 lg:grid-cols-2">
              {activeGuide.cases.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-indigo-500/25 bg-indigo-950/15 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-sm font-bold text-white">{c.title}</h5>
                    <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                      {c.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs italic text-slate-300">{c.scenario}</p>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-200">
                    {c.keyAnswerPoints.map((pt, i) => (
                      <li key={i} className="rounded-lg bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px]">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* C. WHAT TO SKIP (LOW-ROI TIME TRAPS) */}
          <div className="mt-7">
            <h4 className="flex items-center gap-2 text-sm font-bold tracking-wider text-rose-400 uppercase">
              <Ban className="h-4 w-4" />
              What to SKIP (Save Your 10 Days!)
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {activeGuide.skipList.map((sk) => (
                <div
                  key={sk.topic}
                  className="rounded-2xl border border-rose-500/25 bg-rose-950/15 p-4"
                >
                  <div className="text-xs font-bold text-rose-300 line-through decoration-rose-400/60">
                    {sk.topic}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{sk.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* D. APP WARM-UP LINKS */}
          {activeGuide.warmupLinks.length > 0 && (
            <div className="mt-7 border-t border-slate-800 pt-5 no-print">
              <div className="mb-2.5 text-xs font-bold tracking-wider text-slate-400 uppercase">
                Quick Concept Warm-Up Inside Your App
              </div>
              <div className="flex flex-wrap gap-2.5">
                {activeGuide.warmupLinks.map((lnk) => (
                  <Link
                    key={lnk.datasetId}
                    href={`/${lnk.mode}?datasetId=${lnk.datasetId}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                  >
                    {lnk.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
                {activeGuide.key === 'cse' && (
                  <>
                    <button
                      type="button"
                      onClick={() => onJumpTab('cheat-sheet')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/25"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                      Open CSE Cheat Sheet Tab
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpTab('model-test')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Open 170-Mark Model Test
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. INTERACTIVE 10-DAY DAILY STUDY PLAN & TASK CHECKLIST */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
              <Calendar className="h-4 w-4" />
              Day-by-Day Execution Schedule (40 Concrete Tasks)
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              10-Day Study Plan &amp; Daily Task Tracker (Dec 23 – Jan 1)
            </h2>
          </div>

          <div className="flex items-center gap-3 no-print">
            <div className="rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300">
              Completed:{' '}
              <strong className="text-emerald-400">
                {doneTasks}/{totalTasks}
              </strong>{' '}
              ({Math.round((doneTasks / totalTasks) * 100)}%)
            </div>
            {doneTasks > 0 && (
              <button
                type="button"
                onClick={resetAllTasks}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-400 transition-all duration-300"
            style={{ width: `${Math.round((doneTasks / totalTasks) * 100)}%` }}
          />
        </div>

        {/* Day Filter Strip */}
        <div className="mb-6 flex flex-wrap items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={() => setSelectedDay('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              selectedDay === 'all'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
            }`}
          >
            All 10 Days
          </button>
          {TEN_DAY_PLAN.map((d) => {
            const dayDone = d.tasks.filter((t) => checkedMap[t.id]).length;
            const allDone = dayDone === d.tasks.length;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedDay === d.day
                    ? 'bg-emerald-500 text-slate-950'
                    : allDone
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                      : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
                }`}
              >
                Day {d.day} ({dayDone}/{d.tasks.length})
              </button>
            );
          })}
        </div>

        {/* Day Cards */}
        <div className="space-y-5">
          {visibleDays.map((day) => {
            const dayDoneCount = day.tasks.filter((t) => checkedMap[t.id]).length;
            const dayComplete = dayDoneCount === day.tasks.length;
            return (
              <div
                key={day.day}
                className={`rounded-2xl border p-5 transition-all ${
                  dayComplete
                    ? 'border-emerald-500/40 bg-emerald-950/15'
                    : day.day === 8
                      ? 'border-amber-500/40 bg-amber-950/10'
                      : 'border-slate-800 bg-slate-900/70'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-300">
                        {day.dateLabel}
                      </span>
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                        {day.totalHours}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white sm:text-lg">{day.theme}</h3>
                    <p className="mt-0.5 text-xs text-emerald-300/90">
                      <strong>Milestone:</strong> {day.milestone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-right">
                    <button
                      type="button"
                      onClick={() => toggleDayAnswers(day.tasks.map((t) => t.id))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/35 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25 no-print"
                    >
                      <BookOpenText className="h-3.5 w-3.5" />
                      {day.tasks.every((t) => openAnswers[t.id])
                        ? 'Hide Day Notes'
                        : 'Show All Day Answers'}
                    </button>
                    <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-slate-200 ring-1 ring-slate-800">
                      {dayDoneCount}/{day.tasks.length} Done
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {day.tasks.map((task) => {
                    const isDone = !!checkedMap[task.id];
                    const isAnswerOpen = !!openAnswers[task.id];
                    const answerData = DAILY_ANSWERS[task.id];
                    return (
                      <div
                        key={task.id}
                        className={`rounded-xl border p-3.5 transition-all ${
                          isDone
                            ? 'border-emerald-500/30 bg-emerald-950/25'
                            : 'border-slate-800/90 bg-slate-950/60 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            aria-label={`Mark ${task.subjectLabel} complete`}
                            className="mt-0.5 shrink-0 transition-transform active:scale-95"
                          >
                            {isDone ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                            ) : (
                              <Circle className="h-5 w-5 text-slate-500 hover:text-emerald-400" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${subjectBadgeColor(
                                    task.subject
                                  )}`}
                                >
                                  {task.subjectLabel}
                                </span>
                                <span className="text-[11px] font-medium text-slate-500">
                                  Deliverable:{' '}
                                  <span className="text-slate-300">{task.deliverable}</span>
                                </span>
                              </div>

                              {answerData && (
                                <button
                                  type="button"
                                  onClick={() => toggleAnswer(task.id)}
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors no-print ${
                                    isAnswerOpen
                                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                                      : 'bg-slate-800/90 text-slate-200 hover:bg-slate-700'
                                  }`}
                                >
                                  <BookOpenText className="h-3.5 w-3.5" />
                                  {isAnswerOpen ? 'Hide Answers' : 'Written Answers'}
                                  {isAnswerOpen ? (
                                    <ChevronUp className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              )}
                            </div>

                            <p
                              className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                                isDone ? 'text-slate-400 line-through' : 'text-slate-200'
                              }`}
                            >
                              {task.task}
                            </p>

                            {isAnswerOpen && answerData && (
                              <div className="mt-3.5 space-y-3 border-t border-slate-800/90 pt-3.5">
                                <p className="text-xs font-medium text-emerald-300/90">
                                  {answerData.summary}
                                </p>
                                {answerData.sections.map((sec) => (
                                  <div
                                    key={sec.heading}
                                    className="rounded-xl border border-slate-800 bg-slate-900/90 p-3.5"
                                  >
                                    <h5 className="text-xs font-bold text-indigo-300 sm:text-sm">
                                      {sec.heading}
                                    </h5>
                                    <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                                      {sec.body}
                                    </pre>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
