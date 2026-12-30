'use client';

import React, { useState } from 'react';
import { BarChart3, Calculator, PenTool, Languages, Eye, EyeOff } from 'lucide-react';
import {
  STATS_FORMULAS,
  STATS_PROBLEMS,
  GENERAL_MATH_PROBLEMS,
  FOCUS_ESSAYS,
  TRANSLATION_DRILLS,
} from '@/data/bb-written/non-ict-50-bank';

type NonIctSub = 'stats' | 'math' | 'focus' | 'translation';

export default function NonIct50Tab() {
  const [sub, setSub] = useState<NonIctSub>('stats');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const toggleSol = (id: string) => setOpenSolutions((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 no-print">
        {(
          [
            { key: 'stats', label: 'Statistics (10m)', sub: '12 Formulas + 10 Solved', icon: BarChart3 },
            { key: 'math', label: 'General Math (20m)', sub: '15 Bank Written Solved', icon: Calculator },
            { key: 'focus', label: 'Focus Writing (10m)', sub: '6 Ready 8-Min Essays', icon: PenTool },
            { key: 'translation', label: 'B→E Translation (10m)', sub: '8 Banking Passages', icon: Languages },
          ] as { key: NonIctSub; label: string; sub: string; icon: React.ElementType }[]
        ).map((t) => {
          const Icon = t.icon;
          const active = sub === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setSub(t.key)}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                active
                  ? 'border-emerald-500/50 bg-emerald-500/10 ring-1 ring-emerald-500/35'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Icon className="h-4 w-4 text-emerald-400" />
                {t.label}
              </div>
              <div className="mt-1 text-[11px] text-slate-400">{t.sub}</div>
            </button>
          );
        })}
      </div>

      {/* 1. FUNDAMENTALS OF STATISTICS (10 MARKS) */}
      {sub === 'stats' && (
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-purple-500/30 bg-slate-900/70">
            <div className="border-b border-slate-800 bg-slate-950/70 px-5 py-3.5">
              <h3 className="text-base font-bold text-white">
                12 Must-Memorize Fundamentals of Statistics Formulas (10 Marks • 7 Mins)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 bg-slate-900 text-[11px] font-bold text-slate-400 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Concept</th>
                    <th className="px-4 py-2.5">Formula</th>
                    <th className="px-4 py-2.5">Exam Use-Case</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {STATS_FORMULAS.map((f) => (
                    <tr key={f.name} className="hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-semibold text-white">{f.name}</td>
                      <td className="px-4 py-2.5 font-mono text-purple-300">{f.formula}</td>
                      <td className="px-4 py-2.5 text-slate-300">{f.whenToUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">10 Worked Statistics Written Problems</h3>
            {STATS_PROBLEMS.map((p) => {
              const open = openSolutions[p.id] ?? true;
              return (
                <div
                  key={p.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-purple-500/20 px-2 py-0.5 text-xs font-bold text-purple-300">
                        Stat #{p.number}
                      </span>
                      <h4 className="text-sm font-bold text-white">{p.topic}</h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSol(p.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700 no-print"
                    >
                      {open ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {open ? 'Hide Steps' : 'Show Steps'}
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-slate-200">{p.prompt}</p>
                  {open && (
                    <div className="mt-3 space-y-2">
                      <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-200">
                        {p.solution}
                      </pre>
                      <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-3 py-1.5 text-xs font-bold text-emerald-300">
                        Final Answer: {p.finalAnswer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. GENERAL MATH PROBLEMS (20 MARKS) */}
      {sub === 'math' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-4 text-xs text-amber-100">
            <strong>2-Hour Strategy:</strong> 4 questions × 5 marks = 20 marks in 14 minutes (~3.5 mins each). Always state the formula first and box your final answer!
          </div>
          {GENERAL_MATH_PROBLEMS.map((p) => {
            const open = openSolutions[p.id] ?? true;
            return (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">
                      Math #{p.number}
                    </span>
                    <h4 className="text-sm font-bold text-white">{p.topic}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSol(p.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700 no-print"
                  >
                    {open ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {open ? 'Hide Steps' : 'Show Steps'}
                  </button>
                </div>
                <p className="mt-2 text-sm text-slate-200">{p.prompt}</p>
                {open && (
                  <div className="mt-3 space-y-2">
                    <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-200">
                      {p.solution}
                    </pre>
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 px-3 py-1.5 text-xs font-bold text-emerald-300">
                      Final Answer: {p.finalAnswer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 3. FOCUS WRITING IN ENGLISH (10 MARKS) */}
      {sub === 'focus' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-blue-500/30 bg-blue-950/15 p-4 text-xs text-blue-100">
            <strong>8-Minute Focus Writing Rule:</strong> Write <strong>160–190 words</strong> in 3 tight paragraphs (Thesis → Data/System Facts → Policy Way Forward). Never let a 10-mark essay steal time from your 150-mark ICT paper!
          </div>
          {FOCUS_ESSAYS.map((e) => (
            <div
              key={e.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 break-inside-avoid"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-blue-500/20 px-2 py-0.5 text-xs font-bold text-blue-300">
                    Essay #{e.number}
                  </span>
                  <h4 className="text-base font-bold text-white">{e.title}</h4>
                </div>
                <span className="text-xs font-semibold text-emerald-400">{e.wordCount}</span>
              </div>
              <div className="mt-3 whitespace-pre-line rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm leading-relaxed text-slate-200">
                {e.essay}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. BANGLA TO ENGLISH TRANSLATION (10 MARKS) */}
      {sub === 'translation' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-teal-500/30 bg-teal-950/15 p-4 text-xs text-teal-100">
            <strong>6-Minute Translation Rule:</strong> Identify subject + verb tense first, use formal banking/ICT terms (<em>financial stability, remittances, cybersecurity framework, uninterrupted payment systems</em>), and keep sentences crisp.
          </div>
          {TRANSLATION_DRILLS.map((tr) => {
            const open = openSolutions[tr.id] ?? true;
            return (
              <div
                key={tr.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-teal-500/20 px-2 py-0.5 text-xs font-bold text-teal-300">
                      Drill #{tr.number}
                    </span>
                    <h4 className="text-sm font-bold text-white">{tr.topic}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSol(tr.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700 no-print"
                  >
                    {open ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {open ? 'Hide English' : 'Show English'}
                  </button>
                </div>
                <p className="mt-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-sm leading-relaxed text-amber-100">
                  {tr.bangla}
                </p>
                {open && (
                  <p className="mt-2.5 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 text-sm leading-relaxed text-emerald-100">
                    {tr.english}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
