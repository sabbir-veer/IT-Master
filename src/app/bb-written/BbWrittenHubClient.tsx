'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  CalendarCheck,
  Cpu,
  Calculator,
  FileText,
  Flame,
  Clock,
  Award,
  Printer,
  Layers,
} from 'lucide-react';
import { BB_WRITTEN_META, FIFTEEN_DAY_PLAN } from '@/data/bb-written/study-plan';
import PlanTab, {
  subscribeBbTasks,
  getBbTasksSnapshot,
  getBbTasksServerSnapshot,
} from './_components/PlanTab';
import Ict150Tab from './_components/Ict150Tab';
import NonIct50Tab from './_components/NonIct50Tab';
import ModelTest200Tab from './_components/ModelTest200Tab';

type BbHubTab = 'plan' | 'ict150' | 'nonict50' | 'model200';

const TOTAL_TASKS = FIFTEEN_DAY_PLAN.reduce((sum, d) => sum + d.tasks.length, 0);

export default function BbWrittenHubClient() {
  const [activeTab, setActiveTab] = useState<BbHubTab>('plan');

  const rawTasks = useSyncExternalStore(
    subscribeBbTasks,
    getBbTasksSnapshot,
    getBbTasksServerSnapshot
  );

  let doneCount = 0;
  try {
    const parsed = JSON.parse(rawTasks) as Record<string, boolean>;
    doneCount = Object.values(parsed).filter(Boolean).length;
  } catch {
    doneCount = 0;
  }

  const pct = Math.round((doneCount / TOTAL_TASKS) * 100);

  const tabs: { id: BbHubTab; label: string; sub: string; icon: React.ElementType }[] = [
    {
      id: 'plan',
      label: 'Analysis & 15-Day Plan',
      sub: '8 Past Papers + 60 Daily Tasks & Notes',
      icon: CalendarCheck,
    },
    {
      id: 'ict150',
      label: '150-Mark ICT Bank',
      sub: 'All 17 Domains (CBDC, SQL, Code, DRP)',
      icon: Cpu,
    },
    {
      id: 'nonict50',
      label: '50-Mark Non-ICT Booster',
      sub: 'Stats (10) + Math (20) + Eng (20)',
      icon: Calculator,
    },
    {
      id: 'model200',
      label: '200-Mark Model Test',
      sub: 'Strict 2-Hour Timed Written Mock',
      icon: FileText,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/35 p-7 sm:p-10 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl no-print" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl no-print" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/35">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>Preli Passed! • BB AD (ICT) Written: {BB_WRITTEN_META.examDateDisplay}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Bangladesh Bank AD (ICT){' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                200-Mark Written Hub
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Built by analyzing all <strong className="text-white">{BB_WRITTEN_META.papersAnalyzed} real Bank Written past papers</strong>{' '}
              (including DU CSE&apos;s <strong className="text-emerald-300">2025 BB AD ICT Written</strong>) and calibrated for{' '}
              <strong className="text-amber-300">200 marks in 2 hours (36 sec/mark)</strong>: ICT 150 (all 17 domains),
              Focus Writing 10, B→E Translation 10, Fundamentals of Statistics 10, and General Math 20.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 no-print">
              <button
                type="button"
                onClick={() => setActiveTab('plan')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                <CalendarCheck className="h-4 w-4" />
                15-Day Plan (Dec 31 → Jan 14)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ict150')}
                className="inline-flex items-center gap-2 rounded-xl border border-teal-500/40 bg-teal-500/15 px-4 py-2.5 text-xs font-semibold text-teal-200 hover:bg-teal-500/25"
              >
                <Cpu className="h-4 w-4" />
                150-Mark ICT Bank
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('nonict50')}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2.5 text-xs font-semibold text-blue-200 hover:bg-blue-500/25"
              >
                <Calculator className="h-4 w-4" />
                Stats, Math &amp; English (50m)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('model200')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
              >
                <FileText className="h-4 w-4" />
                200-Mark 2h Mock
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / PDF
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:min-w-[300px]">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Clock className="h-3.5 w-3.5 text-rose-400" />
                Strict Clock
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">2 Hours</div>
              <div className="text-[11px] text-rose-300">200 marks (36s/mark)</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Layers className="h-3.5 w-3.5 text-emerald-400" />
                ICT Weight
              </div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">150 / 200</div>
              <div className="text-[11px] text-slate-400">75% across 17 domains</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                Merit Target
              </div>
              <div className="mt-1 text-2xl font-extrabold text-amber-300">
                {BB_WRITTEN_META.targetMeritScore}+
              </div>
              <div className="text-[11px] text-slate-400">105+ ICT &amp; 35+ Non-ICT</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">15-Day Progress</div>
              <div className="mt-1 text-2xl font-extrabold text-teal-300">{pct}%</div>
              <div className="text-[11px] text-slate-400">
                {doneCount}/{TOTAL_TASKS} tasks done
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky 4-Tab Switcher */}
      <div className="sticky top-[65px] z-30 mt-6 -mx-4 border-y border-slate-800/80 bg-slate-950/90 px-4 py-3 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border no-print">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/40'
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
                  <div className="truncate text-xs font-bold sm:text-sm">{tab.label}</div>
                  <div className="truncate text-[11px] text-slate-400">{tab.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Tab View */}
      <div className="mt-8">
        {activeTab === 'plan' && <PlanTab />}
        {activeTab === 'ict150' && <Ict150Tab />}
        {activeTab === 'nonict50' && <NonIct50Tab />}
        {activeTab === 'model200' && <ModelTest200Tab />}
      </div>
    </div>
  );
}
