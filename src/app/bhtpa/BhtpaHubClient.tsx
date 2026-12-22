'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  CalendarCheck,
  FileSpreadsheet,
  FileText,
  Flame,
  Users,
  Award,
  Printer,
  Clock,
} from 'lucide-react';
import { EXAM_META, TEN_DAY_PLAN } from '@/data/bhtpa/study-plan';
import StudyPlanTab, {
  BHTPA_TASKS_STORAGE_KEY,
  BHTPA_TASKS_EVENT,
  subscribeTasks,
  getTasksSnapshot,
  getTasksServerSnapshot,
} from './_components/StudyPlanTab';
import CheatSheetTab from './_components/CheatSheetTab';
import ModelTestTab from './_components/ModelTestTab';

type HubTab = 'plan' | 'cheat-sheet' | 'model-test';

const TOTAL_DAILY_TASKS = TEN_DAY_PLAN.reduce((sum, day) => sum + day.tasks.length, 0);

export default function BhtpaHubClient() {
  const [activeTab, setActiveTab] = useState<HubTab>('plan');

  const rawTasks = useSyncExternalStore(
    subscribeTasks,
    getTasksSnapshot,
    getTasksServerSnapshot
  );

  let completedTasksCount = 0;
  try {
    const parsed = JSON.parse(rawTasks) as Record<string, boolean>;
    completedTasksCount = Object.values(parsed).filter(Boolean).length;
  } catch {
    completedTasksCount = 0;
  }

  const completionPct = Math.round((completedTasksCount / TOTAL_DAILY_TASKS) * 100);

  const tabs: { id: HubTab; label: string; sub: string; icon: React.ElementType }[] = [
    {
      id: 'plan',
      label: '10-Day Study Plan & Guide',
      sub: 'Topics, Cases, Skip List & Tasks',
      icon: CalendarCheck,
    },
    {
      id: 'cheat-sheet',
      label: 'CSE Written Cheat Sheet',
      sub: '25 Tables, 10 SQL, 10 Code & 5 Cases',
      icon: FileSpreadsheet,
    },
    {
      id: 'model-test',
      label: '170-Mark Model Test',
      sub: 'Timed Written Mock + Answers',
      icon: FileText,
    },
  ];

  // Keep storage constants referenced cleanly
  void BHTPA_TASKS_STORAGE_KEY;
  void BHTPA_TASKS_EVENT;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/40 p-7 sm:p-10 shadow-2xl print-clean">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl no-print" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl no-print" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-indigo-500/15 px-3.5 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-indigo-500/35">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>{EXAM_META.organization}</span>
              <span>•</span>
              <span className="text-emerald-300">Exam: {EXAM_META.examDateDisplay}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              BHTPA Assistant Programmer{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Written Master Hub
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Complete 10-day written exam battle plan for <strong className="text-white">{EXAM_META.totalSeats} seats</strong>{' '}
              (Full Written + Viva). Designed around the Grade-9 circular marks distribution{' '}
              <strong className="text-emerald-300">Bangla 45 + English 45 + CSE 50 + GK 30 = 170 Marks</strong>{' '}
              and your <strong className="text-amber-300">01.10.2019 BUET</strong> past paper audit—with explicit{' '}
              <em>what to read, real cases, what to skip</em>, a BUET-style CSE written cheat sheet, and a timed 170-mark mock paper.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 no-print">
              <button
                type="button"
                onClick={() => setActiveTab('plan')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <CalendarCheck className="h-4 w-4" />
                Open 10-Day Study Plan
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('cheat-sheet')}
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-4 py-2.5 text-xs font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25"
              >
                <FileSpreadsheet className="h-4 w-4" />
                CSE Written Cheat Sheet
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('model-test')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
              >
                <FileText className="h-4 w-4" />
                170-Mark Model Test
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:min-w-[300px]">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Users className="h-3.5 w-3.5 text-rose-400" />
                Total Seats
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">{EXAM_META.totalSeats}</div>
              <div className="text-[11px] text-rose-300">Grade-9 AP (Written)</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                Top-8 Target
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-300">
                {EXAM_META.top8TargetMarks}+
              </div>
              <div className="text-[11px] text-slate-400">out of {EXAM_META.primaryMarks} marks</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Clock className="h-3.5 w-3.5 text-indigo-400" />
                Sprint Window
              </div>
              <div className="mt-1 text-2xl font-extrabold text-indigo-300">10 Days</div>
              <div className="text-[11px] text-slate-400">Dec 23 → Jan 1</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">Plan Progress</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">{completionPct}%</div>
              <div className="text-[11px] text-slate-400">
                {completedTasksCount}/{TOTAL_DAILY_TASKS} tasks done
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky 3-Tab Switcher */}
      <div className="sticky top-[65px] z-30 mt-6 -mx-4 border-y border-slate-800/80 bg-slate-950/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border no-print">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-left transition-all ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40 shadow-sm'
                    : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{tab.label}</div>
                  <div className="truncate text-[11px] text-slate-400">{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab Content */}
      <div className="mt-8">
        {activeTab === 'plan' && (
          <StudyPlanTab onJumpTab={(tab) => setActiveTab(tab)} />
        )}
        {activeTab === 'cheat-sheet' && <CheatSheetTab />}
        {activeTab === 'model-test' && <ModelTestTab />}
      </div>
    </div>
  );
}
