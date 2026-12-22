'use client';

import React, { useState } from 'react';
import {
  Search,
  Table2,
  Database,
  Code2,
  Cpu,
  Printer,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  CHEAT_CATEGORIES,
  COMPARISON_TABLES,
  SQL_TEMPLATES,
  CODE_TEMPLATES,
  WORKED_CASES,
  CheatCategory,
} from '@/data/bhtpa/cheat-sheet';

type SubView = 'all' | 'tables' | 'sql' | 'code' | 'cases';

export default function CheatSheetTab() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CheatCategory | 'all'>('all');
  const [subView, setSubView] = useState<SubView>('all');
  const [collapsedTables, setCollapsedTables] = useState<Record<string, boolean>>({});

  const q = search.trim().toLowerCase();

  const filteredTables = COMPARISON_TABLES.filter((t) => {
    if (category !== 'all' && t.category !== category) return false;
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.leftHeader.toLowerCase().includes(q) ||
      t.rightHeader.toLowerCase().includes(q) ||
      t.rows.some(
        (r) =>
          r.criterion.toLowerCase().includes(q) ||
          r.left.toLowerCase().includes(q) ||
          r.right.toLowerCase().includes(q)
      )
    );
  });

  const filteredSql = SQL_TEMPLATES.filter((s) => {
    if (category !== 'all' && category !== 'dbms_sql') return false;
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.query.toLowerCase().includes(q) ||
      s.tip.toLowerCase().includes(q)
    );
  });

  const filteredCode = CODE_TEMPLATES.filter((c) => {
    if (category !== 'all' && category !== 'coding_oop_se' && category !== 'security_crypto')
      return false;
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.pythonNote.toLowerCase().includes(q)
    );
  });

  const filteredCases = WORKED_CASES.filter((w) => {
    if (category !== 'all' && w.category !== category) return false;
    if (!q) return true;
    return (
      w.title.toLowerCase().includes(q) ||
      w.prompt.toLowerCase().includes(q) ||
      w.finalAnswer.toLowerCase().includes(q) ||
      w.steps.some((st) => st.toLowerCase().includes(q))
    );
  });

  const toggleTable = (id: string) => {
    setCollapsedTables((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showTables = subView === 'all' || subView === 'tables';
  const showSql = subView === 'all' || subView === 'sql';
  const showCode = subView === 'all' || subView === 'code';
  const showCases = subView === 'all' || subView === 'cases';

  return (
    <div className="space-y-10">
      {/* Controls Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 no-print">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">
              BUET-Style CSE Written Cheat Sheet (50 Marks Master Pack)
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              25 Comparison Tables • 10 Hand-Written SQL Queries • 10 C/C++ &amp; OOP Code Templates • 5 Worked Written Cases
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search AES, KNN, RAID, SQL, A*..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pr-3 pl-9 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Sheet
            </button>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-4">
          {(
            [
              { id: 'all', label: 'Everything (50 Items)' },
              { id: 'tables', label: `Comparison Tables (${COMPARISON_TABLES.length})` },
              { id: 'sql', label: `SQL Queries (${SQL_TEMPLATES.length})` },
              { id: 'code', label: `C/C++ & OOP Code (${CODE_TEMPLATES.length})` },
              { id: 'cases', label: `Worked Cases (${WORKED_CASES.length})` },
            ] as { id: SubView; label: string }[]
          ).map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSubView(v.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                subView === v.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-950/70 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {CHEAT_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                category === cat.key
                  ? 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-500/40'
                  : 'bg-slate-950/50 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: TOP 25 COMPARISON TABLES */}
      {showTables && (
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Table2 className="h-5 w-5 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">
              Top 25 BUET-Style Written Comparison Tables ({filteredTables.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredTables.map((tbl) => {
              const isCollapsed = !!collapsedTables[tbl.id];
              return (
                <div
                  key={tbl.id}
                  className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 break-inside-avoid"
                >
                  <button
                    type="button"
                    onClick={() => toggleTable(tbl.id)}
                    className="flex w-full items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/70 px-4 py-3 text-left"
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-bold text-emerald-300">
                        #{tbl.number}
                      </span>
                      <span className="text-sm font-bold text-white">{tbl.title}</span>
                    </div>
                    <span className="text-slate-400 no-print">
                      {isCollapsed ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronUp className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {!isCollapsed && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="border-b border-slate-800 bg-slate-900/90 text-[11px] font-bold text-slate-400 uppercase">
                          <tr>
                            <th className="px-3 py-2 w-28">Basis</th>
                            <th className="px-3 py-2 text-emerald-300">{tbl.leftHeader}</th>
                            <th className="px-3 py-2 text-indigo-300">{tbl.rightHeader}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/70">
                          {tbl.rows.map((r) => (
                            <tr key={r.criterion} className="hover:bg-slate-800/30">
                              <td className="px-3 py-2 font-semibold text-slate-300">
                                {r.criterion}
                              </td>
                              <td className="px-3 py-2 leading-relaxed text-slate-200">{r.left}</td>
                              <td className="px-3 py-2 leading-relaxed text-slate-200">{r.right}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {tbl.examNote && (
                        <div className="border-t border-amber-500/30 bg-amber-950/25 px-3.5 py-2 text-[11px] font-medium text-amber-200">
                          <strong>Exam Note:</strong> {tbl.examNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {filteredTables.length === 0 && (
              <p className="text-sm text-slate-500">No comparison tables match your filter.</p>
            )}
          </div>
        </section>
      )}

      {/* SECTION 2: 10 HAND-WRITTEN SQL QUERIES */}
      {showSql && (
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Database className="h-5 w-5 text-blue-400" />
            <h3 className="text-xl font-bold text-white">
              10 Must-Know Hand-Written SQL Templates ({filteredSql.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredSql.map((sql) => (
              <div
                key={sql.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 break-inside-avoid"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[11px] font-bold text-blue-300">
                    SQL #{sql.number}
                  </span>
                  <h4 className="text-sm font-bold text-white">{sql.title}</h4>
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-400">{sql.schema}</div>
                <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs leading-relaxed text-emerald-300">
                  {sql.query}
                </pre>
                <p className="mt-2.5 text-xs text-amber-200/90">
                  <strong>Tip:</strong> {sql.tip}
                </p>
              </div>
            ))}
            {filteredSql.length === 0 && (
              <p className="text-sm text-slate-500">No SQL templates match your filter.</p>
            )}
          </div>
        </section>
      )}

      {/* SECTION 3: 10 SHORT WRITTEN C/C++ & OOP TEMPLATES */}
      {showCode && (
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-purple-400" />
            <h3 className="text-xl font-bold text-white">
              10 Short Written Coding &amp; OOP Templates — C/C++ Primary + Python Notes ({filteredCode.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredCode.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 break-inside-avoid"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-[11px] font-bold text-purple-300">
                      Code #{item.number}
                    </span>
                    <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  </div>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-300">
                    {item.language}
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-semibold text-emerald-400">
                  {item.complexity}
                </div>
                <pre className="mt-2.5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-100">
                  {item.code}
                </pre>
                <p className="mt-2.5 text-xs text-slate-300">
                  <strong className="text-indigo-300">Note:</strong> {item.pythonNote}
                </p>
              </div>
            ))}
            {filteredCode.length === 0 && (
              <p className="text-sm text-slate-500">No code templates match your filter.</p>
            )}
          </div>
        </section>
      )}

      {/* SECTION 4: 5 WORKED STEP-BY-STEP WRITTEN CASES */}
      {showCases && (
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Cpu className="h-5 w-5 text-amber-400" />
            <h3 className="text-xl font-bold text-white">
              5 Step-by-Step Worked Written Cases ({filteredCases.length})
            </h3>
          </div>

          <div className="space-y-4">
            {filteredCases.map((wc) => (
              <div
                key={wc.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 break-inside-avoid"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs font-bold text-amber-300">
                    Case #{wc.number}
                  </span>
                  <h4 className="text-base font-bold text-white">{wc.title}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">{wc.prompt}</p>
                <div className="mt-3 space-y-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 font-mono text-xs text-slate-200">
                  {wc.steps.map((st, idx) => (
                    <div key={idx}>{st}</div>
                  ))}
                </div>
                <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-3.5 py-2 text-xs font-bold text-emerald-300">
                  Final Answer: {wc.finalAnswer}
                </div>
              </div>
            ))}
            {filteredCases.length === 0 && (
              <p className="text-sm text-slate-500">No worked cases match your filter.</p>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
