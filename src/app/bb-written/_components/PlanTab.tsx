'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  Clock,
  Flame,
  Layers,
  CheckCircle2,
  Circle,
  BookOpenText,
  ChevronDown,
  ChevronUp,
  Ban,
  Zap,
  Calendar,
  RotateCcw,
} from 'lucide-react';
import {
  PACING_BLUEPRINT,
  PAST_PAPER_ARCHETYPES,
  SYLLABUS_17_DOMAINS,
  BLOCK_GUIDES,
  FIFTEEN_DAY_PLAN,
  BbBlockKey,
} from '@/data/bb-written/study-plan';
import { BB_DAILY_ANSWERS } from '@/data/bb-written/daily-answers';

export const BB_TASKS_KEY = 'bb_ad_written_15day_tasks_v1';
export const BB_TASKS_EVENT = 'bb-ad-written-15day-tasks-change';

export function subscribeBbTasks(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(BB_TASKS_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(BB_TASKS_EVENT, callback);
  };
}

export function getBbTasksSnapshot(): string {
  try {
    return localStorage.getItem(BB_TASKS_KEY) || '{}';
  } catch {
    return '{}';
  }
}

export function getBbTasksServerSnapshot(): string {
  return '{}';
}

export default function PlanTab() {
  const [selectedDay, setSelectedDay] = useState<number | 'all'>('all');
  const [selectedBlock, setSelectedBlock] = useState<BbBlockKey>('ict_bb_modern');
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  const rawChecked = useSyncExternalStore(
    subscribeBbTasks,
    getBbTasksSnapshot,
    getBbTasksServerSnapshot
  );

  let checkedMap: Record<string, boolean> = {};
  try {
    checkedMap = JSON.parse(rawChecked) as Record<string, boolean>;
  } catch {
    checkedMap = {};
  }

  const toggleTask = (id: string) => {
    const next = { ...checkedMap, [id]: !checkedMap[id] };
    try {
      localStorage.setItem(BB_TASKS_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(BB_TASKS_EVENT));
    } catch {
      // ignore
    }
  };

  const resetTasks = () => {
    try {
      localStorage.setItem(BB_TASKS_KEY, '{}');
      window.dispatchEvent(new Event(BB_TASKS_EVENT));
    } catch {
      // ignore
    }
  };

  const toggleNote = (id: string) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleDayNotes = (ids: string[]) => {
    const allOpen = ids.every((id) => openNotes[id]);
    setOpenNotes((prev) => {
      const next = { ...prev };
      for (const id of ids) next[id] = !allOpen;
      return next;
    });
  };

  const activeBlock = BLOCK_GUIDES.find((b) => b.key === selectedBlock) || BLOCK_GUIDES[0];
  const visibleDays =
    selectedDay === 'all'
      ? FIFTEEN_DAY_PLAN
      : FIFTEEN_DAY_PLAN.filter((d) => d.day === selectedDay);

  const totalTasks = FIFTEEN_DAY_PLAN.reduce((sum, d) => sum + d.tasks.length, 0);
  const doneTasks = FIFTEEN_DAY_PLAN.reduce(
    (sum, d) => sum + d.tasks.filter((t) => checkedMap[t.id]).length,
    0
  );

  const blockPill = (b: BbBlockKey) => {
    if (b === 'ict_core') return 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30';
    if (b === 'ict_bb_modern') return 'bg-teal-500/15 text-teal-300 ring-teal-500/30';
    if (b === 'statistics') return 'bg-purple-500/15 text-purple-300 ring-purple-500/30';
    if (b === 'math') return 'bg-amber-500/15 text-amber-300 ring-amber-500/30';
    return 'bg-blue-500/15 text-blue-300 ring-blue-500/30';
  };

  return (
    <div className="space-y-12">
      {/* 1. 2-HOUR (120-MIN) PACING TABLE */}
      <section>
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-rose-400 uppercase">
            <Clock className="h-4 w-4" />
            Survival Rule: 200 Marks in 120 Minutes (36 Seconds / Mark!)
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Exact Exam-Hall Pacing &amp; Target Score Blueprint
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/70 text-[11px] font-bold text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-3">Exam Section</th>
                  <th className="px-4 py-3 text-center">Marks</th>
                  <th className="px-4 py-3 text-center">Time Cap</th>
                  <th className="px-4 py-3 text-center">Target</th>
                  <th className="px-4 py-3">2-Hour Winning Format</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {PACING_BLUEPRINT.map((row) => (
                  <tr key={row.section} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-bold text-white">{row.section}</td>
                    <td className="px-4 py-3 text-center font-bold text-emerald-300">{row.marks}</td>
                    <td className="px-4 py-3 text-center font-semibold text-amber-300">
                      {row.minutes} mins
                      <div className="text-[10px] font-normal text-slate-400">{row.pace}</div>
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-teal-300">{row.target}</td>
                    <td className="px-4 py-3 text-xs text-slate-300">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. ALL 17 OFFICIAL ICT SYLLABUS DOMAINS MATRIX */}
      <section>
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-400 uppercase">
            <Layers className="h-4 w-4" />
            Official Jan 15 Syllabus Map (150 Marks = 75%)
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            All 17 ICT Syllabus Domains &amp; Expected Written Formats
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SYLLABUS_17_DOMAINS.map((d) => {
            const tierCls =
              d.tier === 'New BB Priority'
                ? 'bg-amber-500/15 text-amber-300 ring-amber-500/35'
                : d.tier === 'S-Tier'
                  ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/35'
                  : 'bg-blue-500/15 text-blue-300 ring-blue-500/35';
            return (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4 hover:border-emerald-500/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                    #{d.number}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${tierCls}`}>
                    {d.tier}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-white">{d.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{d.expectedFormat}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. TOP 12 RECURRING ARCHETYPES FROM YOUR 8 REAL PAST WRITTEN PAPERS */}
      <section>
        <div className="mb-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
            <Flame className="h-4 w-4" />
            Real Data: 45 Spreads / 8 Bank Written Papers (2023–2025)
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Top 12 Recurring Written Question Archetypes Found in Your PDF
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {PAST_PAPER_ARCHETYPES.map((a) => (
            <div
              key={a.rank}
              className={`rounded-2xl border p-4 ${
                a.rank === 12
                  ? 'border-amber-500/45 bg-amber-950/15'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-emerald-400">#{a.rank}</span>
                <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                  {a.frequency}
                </span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-white">{a.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{a.pastExamples}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHAT TO READ VS. WHAT TO SKIP BY EXAM BLOCK */}
      <section>
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-white">
            What to Read vs. What to Skip (5 Exam Blocks)
          </h2>
        </div>

        <div className="mb-4 flex flex-wrap gap-2 no-print">
          {BLOCK_GUIDES.map((b) => (
            <button
              key={b.key}
              type="button"
              onClick={() => setSelectedBlock(b.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                selectedBlock === b.key
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
              }`}
            >
              {b.title.split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white">{activeBlock.title}</h3>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">{activeBlock.summary}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-300">
                {activeBlock.marks}
              </span>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-amber-300">
                {activeBlock.timeBudget}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div>
              <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-400 uppercase">
                <Zap className="h-4 w-4" /> Must-Read Written Targets
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-200">
                {activeBlock.mustRead.map((m, i) => (
                  <li key={i} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-rose-400 uppercase">
                <Ban className="h-4 w-4" /> What to Skip (Save Time!)
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-rose-100/90">
                {activeBlock.skipList.map((s, i) => (
                  <li key={i} className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-3">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 15-DAY STANDALONE STUDY PLAN & 60 DAILY TASKS WITH EXPANDABLE WRITTEN NOTES */}
      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-teal-400 uppercase">
              <Calendar className="h-4 w-4" />
              Standalone 15-Day Sprint (Dec 31, 2026 → Jan 14, 2027)
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Day-by-Day Study Plan &amp; Written Notes ({doneTasks}/{totalTasks} Tasks Done)
            </h2>
          </div>

          <div className="flex items-center gap-2.5 no-print">
            {doneTasks > 0 && (
              <button
                type="button"
                onClick={resetTasks}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 transition-all duration-300"
            style={{ width: `${Math.round((doneTasks / totalTasks) * 100)}%` }}
          />
        </div>

        {/* Day Filter Pills */}
        <div className="mb-6 flex flex-wrap items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={() => setSelectedDay('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              selectedDay === 'all'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
            }`}
          >
            All 15 Days
          </button>
          {FIFTEEN_DAY_PLAN.map((d) => {
            const c = d.tasks.filter((t) => checkedMap[t.id]).length;
            const full = c === d.tasks.length;
            return (
              <button
                key={d.day}
                type="button"
                onClick={() => setSelectedDay(d.day)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                  selectedDay === d.day
                    ? 'bg-emerald-500 text-slate-950'
                    : full
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                      : 'bg-slate-900 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
                }`}
              >
                D{d.day} ({c}/{d.tasks.length})
              </button>
            );
          })}
        </div>

        {/* Day Cards */}
        <div className="space-y-5">
          {visibleDays.map((day) => {
            const dayDone = day.tasks.filter((t) => checkedMap[t.id]).length;
            const allDayNotesOpen = day.tasks.every((t) => openNotes[t.id]);
            return (
              <div
                key={day.day}
                className={`rounded-2xl border p-5 ${
                  dayDone === day.tasks.length
                    ? 'border-emerald-500/40 bg-emerald-950/15'
                    : day.day === 12
                      ? 'border-amber-500/45 bg-amber-950/10'
                      : 'border-slate-800 bg-slate-900/70'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                        {day.dateLabel}
                      </span>
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                        {day.hours}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-white sm:text-lg">{day.theme}</h3>
                    <p className="mt-0.5 text-xs text-teal-300/90">
                      <strong>Milestone:</strong> {day.milestone}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDayNotes(day.tasks.map((t) => t.id))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/35 bg-teal-500/15 px-2.5 py-1 text-[11px] font-semibold text-teal-200 hover:bg-teal-500/25 no-print"
                    >
                      <BookOpenText className="h-3.5 w-3.5" />
                      {allDayNotesOpen ? 'Hide Day Notes' : 'Show Day Notes'}
                    </button>
                    <span className="rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-slate-200 ring-1 ring-slate-800">
                      {dayDone}/{day.tasks.length} Done
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {day.tasks.map((task) => {
                    const done = !!checkedMap[task.id];
                    const noteOpen = !!openNotes[task.id];
                    const noteData = BB_DAILY_ANSWERS[task.id];
                    return (
                      <div
                        key={task.id}
                        className={`rounded-xl border p-3.5 ${
                          done
                            ? 'border-emerald-500/30 bg-emerald-950/25'
                            : 'border-slate-800/90 bg-slate-950/60 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            type="button"
                            onClick={() => toggleTask(task.id)}
                            aria-label={`Mark ${task.label} done`}
                            className="mt-0.5 shrink-0"
                          >
                            {done ? (
                              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                            ) : (
                              <Circle className="h-5 w-5 text-slate-500 hover:text-emerald-400" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${blockPill(
                                    task.block
                                  )}`}
                                >
                                  {task.label} ({task.minutes})
                                </span>
                                <span className="text-[11px] text-slate-400">
                                  Output: <strong className="text-slate-300">{task.deliverable}</strong>
                                </span>
                              </div>

                              {noteData && (
                                <button
                                  type="button"
                                  onClick={() => toggleNote(task.id)}
                                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold no-print ${
                                    noteOpen
                                      ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                                  }`}
                                >
                                  <BookOpenText className="h-3.5 w-3.5" />
                                  {noteOpen ? 'Hide Notes' : 'Written Notes'}
                                  {noteOpen ? (
                                    <ChevronUp className="h-3.5 w-3.5" />
                                  ) : (
                                    <ChevronDown className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              )}
                            </div>

                            <p
                              className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                                done ? 'text-slate-400 line-through' : 'text-slate-200'
                              }`}
                            >
                              {task.task}
                            </p>

                            {noteOpen && noteData && (
                              <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3.5">
                                <div className="text-xs font-bold text-teal-300">
                                  {noteData.summary}
                                </div>
                                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                                  {noteData.body}
                                </pre>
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
