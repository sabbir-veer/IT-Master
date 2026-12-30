'use client';

import React, { useState } from 'react';
import { Search, Clock, Printer, ChevronDown, ChevronUp } from 'lucide-react';
import { ICT_GROUPS, ICT_150_BANK, IctDomainGroup } from '@/data/bb-written/ict-150-bank';

export default function Ict150Tab() {
  const [group, setGroup] = useState<IctDomainGroup | 'all'>('all');
  const [search, setSearch] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const q = search.trim().toLowerCase();
  const filtered = ICT_150_BANK.filter((item) => {
    if (group !== 'all' && item.group !== group) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.prompt.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.domainNumbers.toLowerCase().includes(q)
    );
  });

  const toggle = (id: string) => setCollapsed((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 no-print">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">
              150-Mark ICT Master Written Bank (All 17 Official Syllabus Domains)
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              High-density 4–6 minute exam answers covering CBDC, Fintech, Payment Systems, Secure Programming, Big Data, Data Security, Data Centre, Cloud &amp; Past-Paper Core CS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search CBDC, RTGS, Cache, K-Map, SQL..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 py-2 pr-3 pl-9 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {ICT_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setGroup(g.key)}
              className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                group === g.key
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-slate-950/70 text-slate-300 ring-1 ring-slate-800 hover:bg-slate-800'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((item) => {
          const isCollapsed = !!collapsed[item.id];
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="flex w-full items-start justify-between gap-3 border-b border-slate-800 bg-slate-950/70 p-4 text-left sm:p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                      {item.domainNumbers}
                    </span>
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-300 ring-1 ring-amber-500/30">
                      {item.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" /> {item.timeHint}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-400">{item.prompt}</p>
                </div>
                <span className="mt-1 shrink-0 text-slate-400 no-print">
                  {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                </span>
              </button>

              {!isCollapsed && (
                <div className="p-4 sm:p-5">
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed text-slate-100 sm:text-[13px]">
                    {item.answer}
                  </pre>
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-8">
            No ICT items match &ldquo;{search}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
}
