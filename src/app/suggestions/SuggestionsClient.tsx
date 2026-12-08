'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  Target,
  Sparkles,
  BookOpen,
  Flame,
  TrendingUp,
  Layers,
  ShieldAlert,
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  Search,
  Award,
  Cpu,
  Database,
  Network,
  Terminal,
  FileWarning,
  BookmarkCheck,
  Zap,
  Calculator,
  Calendar,
} from 'lucide-react';

interface SubjectWeightRow {
  area: string;
  all10: string;
  itShareNum: number;
  itShareLabel: string;
  recent2526: string;
  priority: 'S-Tier' | 'A-Tier' | 'B-Tier' | 'Baseline';
  priorityNote: string;
}

const SUBJECT_WEIGHTS: SubjectWeightRow[] = [
  {
    area: 'Computer Networks & Subnetting',
    all10: '76 (14.4%)',
    itShareNum: 17.9,
    itShareLabel: '17.9%',
    recent2526: '73 (15.9%)',
    priority: 'S-Tier',
    priorityNote: '#1 Highest Weight',
  },
  {
    area: 'Computer Architecture, Digital Logic & Electronics',
    all10: '44 (8.3%)',
    itShareNum: 10.4,
    itShareLabel: '10.4%',
    recent2526: '38 (8.3%)',
    priority: 'S-Tier',
    priorityNote: '#3 Huge in DU/BSCS',
  },
  {
    area: 'DBMS, Normalization & SQL',
    all10: '43 (8.1%)',
    itShareNum: 10.1,
    itShareLabel: '10.1%',
    recent2526: '37 (8.1%)',
    priority: 'S-Tier',
    priorityNote: '#2 Core Favorite',
  },
  {
    area: 'Data Structures & Algorithms',
    all10: '43 (8.1%)',
    itShareNum: 10.1,
    itShareLabel: '10.1%',
    recent2526: '35 (7.6%)',
    priority: 'S-Tier',
    priorityNote: '#4 Core Favorite',
  },
  {
    area: 'Operating Systems, Memory & Linux',
    all10: '30 (5.7%)',
    itShareNum: 7.1,
    itShareLabel: '7.1%',
    recent2526: '30 (6.6%)',
    priority: 'S-Tier',
    priorityNote: '#5 Every 2025–26 Exam',
  },
  {
    area: 'Cyber Security & Cryptography',
    all10: '27 (5.1%)',
    itShareNum: 6.4,
    itShareLabel: '6.4%',
    recent2526: '23 (5.0%)',
    priority: 'A-Tier',
    priorityNote: 'Fast Rising',
  },
  {
    area: 'Programming, C/C++ Tracing & OOP',
    all10: '26 (4.9%)',
    itShareNum: 6.1,
    itShareLabel: '6.1%',
    recent2526: '18 (3.9%)',
    priority: 'A-Tier',
    priorityNote: 'Huge in DU/AP',
  },
  {
    area: 'Software Engineering & System Design',
    all10: '22 (4.2%)',
    itShareNum: 5.2,
    itShareLabel: '5.2%',
    recent2526: '21 (4.6%)',
    priority: 'A-Tier',
    priorityNote: 'Surged in Oct 2026',
  },
  {
    area: 'Cloud, Data Center & AI/ML',
    all10: '22 (4.2%)',
    itShareNum: 5.2,
    itShareLabel: '5.2%',
    recent2526: '20 (4.4%)',
    priority: 'A-Tier',
    priorityNote: 'Surged in 2025–26',
  },
  {
    area: 'Web Technologies & HTTP/REST',
    all10: '19 (3.6%)',
    itShareNum: 4.5,
    itShareLabel: '4.5%',
    recent2526: '14 (3.1%)',
    priority: 'B-Tier',
    priorityNote: 'Status Codes & REST',
  },
  {
    area: 'General IT Fundamentals',
    all10: '73 (13.8%)',
    itShareNum: 17.2,
    itShareLabel: '17.2%',
    recent2526: '49 (10.7%)',
    priority: 'Baseline',
    priorityNote: 'Mostly 2016 Papers',
  },
  {
    area: 'Non-IT: Math, GK/Banking, English, Bangla',
    all10: '103 (19.5%)',
    itShareNum: 0,
    itShareLabel: '—',
    recent2526: '100 (21.8%)',
    priority: 'B-Tier',
    priorityNote: 'Math & Banking GK ROI',
  },
];

const QUESTION_TYPES = [
  {
    pattern: 'Conceptual / Direct Fact',
    all10: '66.7%',
    directBB: '63.9%',
    takeaway: 'Master crisp 1-line distinctions (2NF vs 3NF vs BCNF, IDS vs IPS, Mutex vs Semaphore).',
  },
  {
    pattern: 'Numerical / Calculation / Complexity',
    all10: '16.3%',
    directBB: '23.1%',
    highlight: true,
    takeaway:
      'Biggest differentiator in BB exams! Zero ambiguity — subnetting, 2’s complement, CPU scheduling, binary/hex, quant.',
  },
  {
    pattern: 'Acronym / Port / Layer / Command',
    all10: '6.8%',
    directBB: '1.4% (7.6% in 2025–26)',
    takeaway:
      'Free marks in 5 seconds: HTTPS 443, SSH 22, SMTP 25/587, DNS 53, DHCP, BGP 179, netstat, chmod, traceroute.',
  },
  {
    pattern: "Negative / Trap ('NOT' / 'EXCEPT')",
    all10: '4.4%',
    directBB: '6.1%',
    takeaway:
      'Read slowly! Classic traps: NOT a web server (PHP), NOT a deadlock condition (Preemption allowed), NOT shared by threads (Stack).',
  },
  {
    pattern: 'SQL Query / Tracing',
    all10: '4.0%',
    directBB: '3.4%',
    takeaway:
      'Execution order (FROM first!), HAVING vs WHERE, TRUNCATE vs DELETE vs DROP, INNER JOIN, COUNT(*) vs COUNT(col).',
  },
  {
    pattern: 'Code Tracing / Syntax',
    all10: '1.9%',
    directBB: '2.0%',
    takeaway:
      'Pointer arithmetic (*p), loops + continue, static variables, short-circuit &&, recursion call count (2^n - 1).',
  },
];

const SETTER_DNA = [
  {
    name: 'DU-Style (Exact Previous BB AD ICT)',
    source: 'BB_AD_ICT_07.02.2025.json',
    badge: 'Primary Target',
    accent: 'emerald',
    points: [
      'C/C++ output tracing (*p pointer arithmetic, << operator overloading)',
      'Basic Electronics + Digital Logic: Rectifier AC→DC (asked twice!), Zener diode (asked twice!), parallel resistors, NAND universal gate, 2’s complement of hex',
      'Priority Queue = Heap (asked twice!), SQL execution order (FROM), Non-preemptive Priority Scheduling TAT calculation',
      'Email/TLS & Digital Signature (RSA/Asymmetric), Docker/Docker Hub, /24 = 254 usable hosts, plus 5 GK + 5 analytical Math questions',
    ],
  },
  {
    name: 'BSCS / ITEE-Style (FE-Exam Pattern)',
    source: 'BB_SO_IT_BSCS_23.10.2025.json',
    badge: 'Direct BB/BSCS',
    accent: 'blue',
    points: [
      'Classic computer architecture & OS reasoning: Hex logical right shift, 2’s complement overflow, ECC redundant bits, interrupt-driven I/O CPU %',
      'Storage & Reliability: Write-back cache, RAID 0/1/5, Hot Site, Incremental Backup, Fail-safe & Fail-over',
      'OS & DSA: Thrashing, Major Page Fault, FCFS & Preemptive Priority, Postfix evaluation, Post-order traversal, Bubble Sort swaps N(N-1)/2',
      'Software Engineering: Integration Testing, Scrum Sprint, Earned Value, COCOMO estimation',
    ],
  },
  {
    name: 'Late-2026 Surge (Combined Bank 2026)',
    source: 'CB_AP_31_10_2026 & CB_SO_ANEANSE_16_10_2026 & Officer_IT_2026',
    badge: 'Newest Trend',
    accent: 'purple',
    points: [
      'Heavy IPv4 CIDR/VLSM subnetting (/26=62, /27=30, /28=14, /29=6, network & broadcast address)',
      'DBMS Concurrency: Two-Phase Locking (Growing & Shrinking), Conflict Serializability (Acyclic precedence graph), Dirty Read',
      'Security: Salted password hashing (3 exams in 2026!), Parameterized queries for SQLi, CSRF, DMZ, IDS, WPA2/CCMP',
      'Modern Stack: SOLID principles, CAP Theorem, Microservices, Cyclomatic Complexity, HTTP Status Codes (201/202/403/404/500), Linux CLI (netstat, chmod, tcpdump, /etc/hosts), AI/LLM (Transformer, Token, MCP Server, Cosine Similarity)',
    ],
  },
];

const REPEATED_CONCEPTS = [
  {
    rank: 1,
    concept: 'Number Systems & 2’s Complement (Bin ↔ Dec ↔ Hex ↔ Oct)',
    frequency: '7 exams (13 Qs)',
    anchor: "101101₂ = 45 | 11111101 (2's) = -3 | (65)₁₆ 2's comp = 10011011",
    category: 'Architecture',
  },
  {
    rank: 2,
    concept: 'Stack Applications (LIFO, Recursion, Balanced Brackets, Postfix/Prefix)',
    frequency: '6 exams (10 Qs)',
    anchor: 'Stack implements recursion, balanced parentheses, and postfix/prefix evaluation',
    category: 'DSA',
  },
  {
    rank: 3,
    concept: 'ACID Properties (Bank Transfer Rollback = Atomicity; D = Durability)',
    frequency: '5 exams',
    anchor: 'Atomicity = all-or-nothing rollback; Durability = survives crash after COMMIT',
    category: 'DBMS',
  },
  {
    rank: 4,
    concept: 'Firewall Purpose (Monitors & Filters Incoming/Outgoing Network Traffic)',
    frequency: '5 exams',
    anchor: 'Filters packets and protects internal LAN from unauthorized access',
    category: 'Security',
  },
  {
    rank: 5,
    concept: 'DBMS Normalization (2NF Partial, 3NF Transitive, BCNF Super Key)',
    frequency: '5 exams',
    anchor: '2NF removes partial dependency; 3NF removes transitive dependency',
    category: 'DBMS',
  },
  {
    rank: 6,
    concept: 'CPU Scheduling (Priority Starvation, FCFS/SJF/RR/Priority TAT)',
    frequency: '5 exams (8 Qs)',
    anchor: 'Priority → Starvation; SJF → Min avg waiting time; RR → Fixed time quantum',
    category: 'OS',
  },
  {
    rank: 7,
    concept: 'OSI Layer Routing & Well-Known Ports (HTTPS 443, HTTP 80, SSH 22, SMTP 25/587)',
    frequency: '5 exams',
    anchor: 'Routing = Layer 3 (Network / Router); HTTPS = 443; SSH = 22',
    category: 'Networks',
  },
  {
    rank: 8,
    concept: 'IPv4 Subnetting & CIDR Usable Hosts (/24, /26, /27, /28, /29)',
    frequency: '4 exams (7 Qs)',
    anchor: 'Usable hosts = 2^(32 - prefix) - 2  (/24=254, /26=62, /27=30, /28=14, /29=6)',
    category: 'Networks',
  },
  {
    rank: 9,
    concept: 'Password Security (Salted Hashing) & SQL Injection (Parameterized Queries)',
    frequency: '4 exams (all 2026!)',
    anchor: 'Salted hash blocks offline/rainbow attacks; Parameterized queries stop SQLi',
    category: 'Security',
  },
  {
    rank: 10,
    concept: 'Integration Testing (Testing Interfaces Between Software Modules)',
    frequency: '3 exams',
    anchor: 'BB AD ICT Feb 2025, BB SO IT BSCS Oct 2025, CB SO ANE/ANSE Oct 2026',
    category: 'SE',
  },
  {
    rank: 11,
    concept: 'RAID Levels (RAID 0 Speed, RAID 1 Mirror, RAID 5 Distributed Parity, RAID 10)',
    frequency: '3 exams (5 Qs)',
    anchor: 'RAID 5 = block-level striping + distributed parity (tolerates 1 disk failure)',
    category: 'Architecture',
  },
  {
    rank: 12,
    concept: 'Thread Private Memory (Stack is Private Per Thread!)',
    frequency: '2 exams (verbatim)',
    anchor: 'Code/Data/Heap/Files are shared; Stack & Registers are private per thread',
    category: 'OS',
  },
  {
    rank: 13,
    concept: 'Two-Phase Locking (2PL) Protocol Phases',
    frequency: '2 exams (verbatim)',
    anchor: 'Growing phase (acquiring locks) & Shrinking phase (releasing locks)',
    category: 'DBMS',
  },
  {
    rank: 14,
    concept: 'Heap for Priority Queue & Merge Sort Worst-Case O(n log n)',
    frequency: '2–3 exams',
    anchor: 'Priority Queue = Heap (asked 2x in BB AD ICT 2025); Merge Sort guarantees O(n log n)',
    category: 'DSA',
  },
  {
    rank: 15,
    concept: 'OOP Encapsulation Violation (Global Variables Violate Encapsulation)',
    frequency: '2 exams',
    anchor: 'Exact concept repeated in BB AD ICT Feb 2025 & BCC AP 2023',
    category: 'OOP',
  },
  {
    rank: 16,
    concept: 'Bank IT Quantitative Math Templates',
    frequency: '2–3 exams each',
    anchor: 'CI-SI = P(r/100)², Markup+Discount %, Father-Son Age, Boats & Streams, log(x²y), 2-Set Venn, b²-4ac=0',
    category: 'Quant',
  },
];

const BLIND_SPOTS = [
  {
    title: 'Bangladesh Bank Payment Systems & Compliance',
    priorCount: '0–2 Qs in repo',
    icon: LandmarkIcon,
    topics: [
      'BD-RTGS',
      'BEFTN',
      'NPSB',
      'BACPS / BACH',
      'SWIFT & ISO 20022 / BIC',
      'Binimoy (IDTP)',
      'Bangla QR',
      'Maker-Checker',
      'HSM',
      'PCI-DSS',
      'ISO/IEC 27001',
      'RTO vs RPO',
      'Tier IV Data Center',
    ],
  },
  {
    title: 'Enterprise Cyber Security & SOC',
    priorCount: '1–2 Qs in repo',
    icon: ShieldAlert,
    topics: [
      'Zero Trust',
      'IDS vs IPS',
      'SIEM',
      'WAF',
      'Kerberos (Port 88)',
      'Diffie-Hellman',
      'HMAC',
      'X.509 / PKI',
      'Digital Signature Key Rule',
      'Perfect Forward Secrecy',
      'SSRF',
      'Stored XSS',
    ],
  },
  {
    title: 'Advanced DBMS & SQL',
    priorCount: '0–2 Qs in repo',
    icon: Database,
    topics: [
      'DELETE vs TRUNCATE vs DROP',
      'Isolation Levels & Phantom Read',
      'BCNF Formal Definition',
      'B+ Tree vs B-Tree',
      '2nd Highest Salary Subquery',
      'UNION vs UNION ALL',
      'COUNT(*) vs COUNT(col)',
      'NULL = NULL Trap',
      'MVCC',
      'WAL',
      'DENSE_RANK()',
      'Clustered Index',
    ],
  },
  {
    title: 'OS & Linux Internals',
    priorCount: '0–2 Qs in repo',
    icon: Terminal,
    topics: [
      'fork() Child Count (2^n - 1)',
      'Zombie vs Orphan Process',
      'TLB Effective Access Time',
      'Mutex vs Binary Semaphore',
      'Banker’s Safe State',
      'Priority Inversion',
      'chmod 750 / 755',
      'umask 022',
      '/etc/shadow',
      'kill -9 (SIGKILL)',
      'cron Expressions',
      'inode',
    ],
  },
  {
    title: 'C/C++ Code Tracing & OOP Traps',
    priorCount: 'Low coverage',
    icon: Cpu,
    topics: [
      'static Local Variables',
      'malloc() vs calloc()',
      'union vs struct sizeof',
      'Short-circuit && Evaluation',
      'C++ virtual Function / vtable',
      'Runtime vs Compile-Time Polymorphism',
    ],
  },
  {
    title: '2026 Web, Cloud & AI Details',
    priorCount: 'Low coverage',
    icon: Network,
    topics: [
      'HTTP 401 vs 403',
      '502 vs 503 Status Codes',
      'REST Idempotency',
      'JWT Header.Payload.Signature',
      'CORS',
      'Docker vs VM',
      'Kubernetes Pod',
      'F1-Score & Overfitting',
      'Transformer Self-Attention',
      'SOLID (LSP)',
      'Observer Pattern',
      'git fetch vs pull',
    ],
  },
];

function LandmarkIcon(props: React.SVGProps<SVGSVGElement>) {
  return <Award {...props} />;
}

interface SuggestionSetCard {
  id: string;
  rank: string;
  title: string;
  file: string;
  totalQs: number;
  newGapQs: number;
  tag: string;
  tagColor: string;
  purpose: string;
  recommendedMode: 'quiz' | 'reading';
}

const SUGGESTION_SETS: SuggestionSetCard[] = [
  {
    id: 'bb_ad_ict_s_tier_master_100',
    rank: '#1 MASTER PRIORITY',
    title: 'S-Tier Master Suggestion (100 Qs)',
    file: 's_tier_master_suggestion_100.json',
    totalQs: 100,
    newGapQs: 37,
    tag: 'Highest Exam Probability',
    tagColor: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
    purpose:
      'Weighted directly to Dec 11 BB AD (ICT) probabilities: 63 top curated/repeated questions across your entire repo + 37 brand-new high-yield gap predictions.',
    recommendedMode: 'quiz',
  },
  {
    id: 'bb_ad_ict_repeated_goldmine_60',
    rank: '#2 PURE REPEATS',
    title: 'Repeated Questions Goldmine (60 Qs)',
    file: 'repeated_goldmine_60.json',
    totalQs: 60,
    newGapQs: 0,
    tag: 'Multi-Exam Citations',
    tagColor: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
    purpose:
      'Every concept that appeared across multiple real Bangladesh Bank & Combined Bank IT papers (2016–2026), deduplicated with exact source exam citations.',
    recommendedMode: 'reading',
  },
  {
    id: 'bb_ad_ict_practice_numerical_tracing_50',
    rank: '#3 SCORE MULTIPLIER',
    title: 'Practice Set 01 — Numerical, Subnetting & Code Tracing (50 Qs)',
    file: 'practice_set_01_numerical_tracing_50.json',
    totalQs: 50,
    newGapQs: 13,
    tag: '23% of Direct BB Papers',
    tagColor: 'bg-blue-500/15 text-blue-300 ring-blue-500/30',
    purpose:
      'High-scoring calculation & tracing drill: IPv4 CIDR/VLSM subnetting, binary/hex/2’s complement, CPU scheduling, FIFO/TLB math, C/SQL output tracing, electronics, and quant.',
    recommendedMode: 'quiz',
  },
  {
    id: 'bb_ad_ict_practice_gap_filler_50',
    rank: '#4 BLIND-SPOT PLUGGER',
    title: 'Practice Set 02 — Banking IT, Security, Linux, SQL & 2026 Tech (50 Qs)',
    file: 'practice_set_02_gap_filler_banking_modern_50.json',
    totalQs: 50,
    newGapQs: 50,
    tag: '100% New Gap Qs',
    tagColor: 'bg-purple-500/15 text-purple-300 ring-purple-500/30',
    purpose:
      '50 brand-new questions (all tagged new_predicted_gap) covering Bangladesh Bank payment systems, SOC/PKI/OWASP, advanced SQL/isolation, OS/Linux internals, and 2026 Cloud/AI/APIs. Zero overlap with S-Tier.',
    recommendedMode: 'reading',
  },
  {
    id: 'bb_ad_ict_practice_simulation_mock_60',
    rank: '#5 DRESS REHEARSAL',
    title: 'Practice Set 03 — Dec 11 Full Simulation Mock: DU + BSCS Blend (60 Qs)',
    file: 'practice_set_03_du_bscs_mixed_mock_60.json',
    totalQs: 60,
    newGapQs: 0,
    tag: '60-Min Timed Mock',
    tagColor: 'bg-rose-500/15 text-rose-300 ring-rose-500/30',
    purpose:
      'Realistic 60-minute timed simulation combining DU-style (BB AD ICT 2025) and BSCS-style (BB SO IT 2025 / Oct 2026) patterns. 100% disjoint from S-Tier & Practice Set 02.',
    recommendedMode: 'quiz',
  },
];

interface BattleTask {
  id: string;
  window: string;
  title: string;
  detail: string;
  datasetId?: string;
  mode?: 'quiz' | 'reading';
}

const BATTLE_PLAN: BattleTask[] = [
  {
    id: 'dec8_stier',
    window: 'Dec 8 (Tonight)',
    title: 'Run S-Tier Master Suggestion (100 Qs)',
    detail:
      'Take in Quiz Mode (or Reading Mode for weak topics). Bookmark every missed question—especially the 37 new_predicted_gap items.',
    datasetId: 'bb_ad_ict_s_tier_master_100',
    mode: 'quiz',
  },
  {
    id: 'dec9_am_ps1',
    window: 'Dec 9 (Morning)',
    title: 'Drill Practice Set 01: Calculations & Code Tracing (50 Qs)',
    detail:
      'Solve with pen & paper: CIDR subnetting, 2’s complement, CPU scheduling TAT/WT, and C pointer/SQL tracing for guaranteed exam marks.',
    datasetId: 'bb_ad_ict_practice_numerical_tracing_50',
    mode: 'quiz',
  },
  {
    id: 'dec9_pm_ps2',
    window: 'Dec 9 (Evening)',
    title: 'Master Practice Set 02: Critical Blind Spots (50 Qs)',
    detail:
      'Lock down Bangladesh Bank systems (RTGS/BEFTN/NPSB/BACPS/SWIFT/Binimoy), SOC/PKI/OWASP, SQL isolation levels, Linux internals & 2026 AI/Cloud.',
    datasetId: 'bb_ad_ict_practice_gap_filler_50',
    mode: 'reading',
  },
  {
    id: 'dec10_am_ps3',
    window: 'Dec 10 (Morning)',
    title: 'Take Practice Set 03: Full 60-Min Simulation Mock (60 Qs)',
    detail:
      'Strict 60-minute timer, negative marking discipline (skip guesses unless you can eliminate 2 options!).',
    datasetId: 'bb_ad_ict_practice_simulation_mock_60',
    mode: 'quiz',
  },
  {
    id: 'dec10_pm_repeats',
    window: 'Dec 10 (Night)',
    title: 'Rapid-Fire Review: Repeated Goldmine (60 Qs) + Mistake Vault',
    detail:
      'Skim all 60 recurring past-paper classics and re-test only your missed questions from the S-Tier Master Set.',
    datasetId: 'bb_ad_ict_repeated_goldmine_60',
    mode: 'reading',
  },
  {
    id: 'dec11_am_anchor',
    window: 'Dec 11 (Exam Morning)',
    title: 'Skim Quick Formula & Fact Anchor Only — Stay Calm!',
    detail:
      'No brand-new heavy topics. Review the CIDR table, well-known ports, SQL execution order, Digital Signature key rule, and banking payment systems below.',
  },
];

const BATTLE_STORAGE_KEY = 'bb_ad_ict_dec11_battle_plan_v1';
const BATTLE_EVENT = 'bb-ad-ict-battle-plan-change';

function subscribeBattlePlan(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(BATTLE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(BATTLE_EVENT, callback);
  };
}

function getBattlePlanSnapshot(): string {
  try {
    return localStorage.getItem(BATTLE_STORAGE_KEY) || '{}';
  } catch {
    return '{}';
  }
}

function getBattlePlanServerSnapshot(): string {
  return '{}';
}

export default function SuggestionsClient() {
  const [repeatSearch, setRepeatSearch] = useState('');
  const [activeAnchor, setActiveAnchor] = useState<string>('sets');

  const rawChecked = useSyncExternalStore(
    subscribeBattlePlan,
    getBattlePlanSnapshot,
    getBattlePlanServerSnapshot
  );

  let checkedTasks: Record<string, boolean> = {};
  try {
    checkedTasks = JSON.parse(rawChecked) as Record<string, boolean>;
  } catch {
    checkedTasks = {};
  }

  const toggleTask = (id: string) => {
    const next = { ...checkedTasks, [id]: !checkedTasks[id] };
    try {
      localStorage.setItem(BATTLE_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(BATTLE_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const completedCount = BATTLE_PLAN.filter((t) => checkedTasks[t.id]).length;
  const filteredRepeats = REPEATED_CONCEPTS.filter((item) => {
    const q = repeatSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      item.concept.toLowerCase().includes(q) ||
      item.anchor.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  const navSections = [
    { id: 'sets', label: '5 Suggestion Sets' },
    { id: 'battle-plan', label: '3-Day Battle Plan' },
    { id: 'weightage', label: 'Weightage & Patterns' },
    { id: 'setter-dna', label: 'Setter DNA' },
    { id: 'repeats', label: 'Top 16 Repeats' },
    { id: 'blind-spots', label: '6 Blind Spots' },
    { id: 'cheat-sheet', label: 'Exam-Morning Anchor' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/30 p-7 sm:p-10 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              <span>Bangladesh Bank AD (ICT) • Exam Target: December 11</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Master Exam Analysis &amp;{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
                S-Tier Suggestions
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Built from analyzing all <strong className="text-white">10 Bank IT past papers (528 Qs, 2016–2026)</strong>{' '}
              plus your entire <strong className="text-white">1,476-question repository</strong>. Launch any of the{' '}
              <strong className="text-emerald-300">5 curated suggestion sets (320 Qs)</strong> directly in Quiz or Reading Mode.
              Brand-new gap predictions not in your prior dataset are tagged{' '}
              <code className="rounded bg-purple-500/20 px-1.5 py-0.5 text-xs font-semibold text-purple-300 ring-1 ring-purple-500/30">
                new_predicted_gap
              </code>
              .
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/quiz?datasetId=bb_ad_ict_s_tier_master_100"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Launch S-Tier Master (100 Qs)
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/reading?datasetId=bb_ad_ict_repeated_goldmine_60"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <BookOpen className="h-4 w-4" />
                Read Repeated Goldmine (60 Qs)
              </Link>
            </div>
          </div>

          {/* Quick KPI Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:min-w-[290px]">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">Past Papers Analyzed</div>
              <div className="mt-1 text-2xl font-extrabold text-white">10</div>
              <div className="text-[11px] text-emerald-400">528 real exam Qs</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">Repo Scanned</div>
              <div className="mt-1 text-2xl font-extrabold text-white">1,476</div>
              <div className="text-[11px] text-slate-400">1,376 unique MCQs</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">Suggestion Sets</div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-400">320 Qs</div>
              <div className="text-[11px] text-slate-400">Across 5 focused sets</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-medium text-slate-400">New Gap Questions</div>
              <div className="mt-1 text-2xl font-extrabold text-purple-400">100</div>
              <div className="text-[11px] text-purple-300">Tagged new_predicted_gap</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Section Jump Bar */}
      <div className="sticky top-[65px] z-30 mt-6 -mx-4 border-y border-slate-800/80 bg-slate-950/90 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {navSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={() => setActiveAnchor(sec.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeAnchor === sec.id
                  ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/35'
                  : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
              }`}
            >
              {sec.label}
            </a>
          ))}
        </div>
      </div>

      {/* SECTION 1: 5 SUGGESTION DATASETS */}
      <section id="sets" className="mt-10 scroll-mt-32">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-400 uppercase">
              <Layers className="h-4 w-4" />
              Ready-to-Launch Datasets
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              5 Curated BB AD (ICT) Suggestion &amp; Practice Sets
            </h2>
          </div>
          <span className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs text-slate-400 ring-1 ring-slate-800">
            Stored in <code className="text-emerald-400">data/BB-AD-ICT/suggestions/</code>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {SUGGESTION_SETS.map((set, idx) => (
            <div
              key={set.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all hover:border-emerald-500/40 ${
                idx === 0
                  ? 'border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/25 lg:col-span-2 shadow-lg shadow-emerald-950/20'
                  : 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                    {set.rank}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${set.tagColor}`}
                    >
                      {set.tag}
                    </span>
                    <span className="rounded-full bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                      {set.totalQs} Qs
                    </span>
                    {set.newGapQs > 0 && (
                      <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-purple-300 ring-1 ring-purple-500/30">
                        +{set.newGapQs} new_predicted_gap
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-white sm:text-xl">{set.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{set.purpose}</p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <code className="text-[11px] text-slate-500">{set.file}</code>
                <div className="flex items-center gap-2.5">
                  <Link
                    href={`/reading?datasetId=${set.id}`}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      set.recommendedMode === 'reading'
                        ? 'bg-teal-500/20 text-teal-300 ring-1 ring-teal-500/40 hover:bg-teal-500/30'
                        : 'border border-slate-700 bg-slate-800/80 text-slate-200 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Reading Mode
                  </Link>
                  <Link
                    href={`/quiz?datasetId=${set.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Start Quiz
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: 3-DAY INTERACTIVE BATTLE PLAN */}
      <section id="battle-plan" className="mt-12 scroll-mt-32">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
              <Calendar className="h-4 w-4" />
              Execution Checklist
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              3-Day Final Battle Plan (Dec 8 Night → Dec 11 Morning)
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300">
            <BookmarkCheck className="h-4 w-4 text-emerald-400" />
            <span>
              Progress:{' '}
              <strong className="text-emerald-400">
                {completedCount}/{BATTLE_PLAN.length}
              </strong>{' '}
              completed
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {BATTLE_PLAN.map((task) => {
            const done = !!checkedTasks[task.id];
            return (
              <div
                key={task.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center sm:justify-between ${
                  done
                    ? 'border-emerald-500/35 bg-emerald-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={`Mark ${task.title} complete`}
                    className="mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-amber-300">
                        <Clock className="h-3 w-3" />
                        {task.window}
                      </span>
                      <h3
                        className={`text-sm font-bold sm:text-base ${
                          done ? 'text-slate-400 line-through' : 'text-white'
                        }`}
                      >
                        {task.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {task.detail}
                    </p>
                  </div>
                </div>

                {task.datasetId && (
                  <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                    <Link
                      href={`/${task.mode || 'quiz'}?datasetId=${task.datasetId}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                    >
                      Open {task.mode === 'reading' ? 'Reading' : 'Quiz'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: SUBJECT WEIGHTAGE & QUESTION TYPE PATTERNS */}
      <section id="weightage" className="mt-12 scroll-mt-32">
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-blue-400 uppercase">
            <TrendingUp className="h-4 w-4" />
            Real Past-Paper Telemetry
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Subject Weightage &amp; Question Type Breakdown
          </h2>
        </div>

        {/* Subject Weightage Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/70 text-xs font-semibold text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-3.5">Subject Area</th>
                  <th className="px-4 py-3.5 text-center">All 10 Papers (n=528)</th>
                  <th className="px-4 py-3.5">IT-Only Share (n=425)</th>
                  <th className="px-4 py-3.5 text-center">Recent 2025–26 (n=458)</th>
                  <th className="px-4 py-3.5">Dec 11 Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {SUBJECT_WEIGHTS.map((row) => {
                  const badgeStyle =
                    row.priority === 'S-Tier'
                      ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
                      : row.priority === 'A-Tier'
                        ? 'bg-blue-500/15 text-blue-300 ring-blue-500/30'
                        : row.priority === 'B-Tier'
                          ? 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
                          : 'bg-slate-800 text-slate-400 ring-slate-700';
                  return (
                    <tr key={row.area} className="hover:bg-slate-800/30">
                      <td className="px-4 py-3 font-medium text-slate-100">{row.area}</td>
                      <td className="px-4 py-3 text-center text-slate-300">{row.all10}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-11 text-xs font-bold text-white">
                            {row.itShareLabel}
                          </span>
                          {row.itShareNum > 0 && (
                            <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-800">
                              <div
                                className={`h-full rounded-full ${
                                  row.priority === 'S-Tier'
                                    ? 'bg-emerald-400'
                                    : row.priority === 'A-Tier'
                                      ? 'bg-blue-400'
                                      : 'bg-slate-500'
                                }`}
                                style={{ width: `${Math.min(100, row.itShareNum * 5)}%` }}
                              />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center text-slate-300">{row.recent2526}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${badgeStyle}`}
                          >
                            {row.priority}
                          </span>
                          <span className="text-xs text-slate-400">{row.priorityNote}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Question Type Cards */}
        <h3 className="mt-8 mb-3 text-lg font-bold text-white">
          Question Format Distribution (Direct BB vs. All Bank IT)
        </h3>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {QUESTION_TYPES.map((qt) => (
            <div
              key={qt.pattern}
              className={`rounded-2xl border p-4 ${
                qt.highlight
                  ? 'border-amber-500/40 bg-amber-950/15'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-bold text-white">{qt.pattern}</h4>
                {qt.highlight && (
                  <span className="shrink-0 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                    HIGH ROI
                  </span>
                )}
              </div>
              <div className="mt-2.5 flex items-center gap-4 text-xs">
                <span className="text-slate-400">
                  All 10: <strong className="text-slate-200">{qt.all10}</strong>
                </span>
                <span className="text-slate-400">
                  Direct BB:{' '}
                  <strong className={qt.highlight ? 'text-amber-300' : 'text-emerald-300'}>
                    {qt.directBB}
                  </strong>
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{qt.takeaway}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: EXAM-SETTER DNA */}
      <section id="setter-dna" className="mt-12 scroll-mt-32">
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-teal-400 uppercase">
            <Target className="h-4 w-4" />
            Question-Setter Profiling
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Exam-Setter DNA: What Dec 11 Could Look Like
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {SETTER_DNA.map((dna) => {
            const borderCls =
              dna.accent === 'emerald'
                ? 'border-emerald-500/35'
                : dna.accent === 'blue'
                  ? 'border-blue-500/35'
                  : 'border-purple-500/35';
            const badgeCls =
              dna.accent === 'emerald'
                ? 'bg-emerald-500/15 text-emerald-300'
                : dna.accent === 'blue'
                  ? 'bg-blue-500/15 text-blue-300'
                  : 'bg-purple-500/15 text-purple-300';
            return (
              <div
                key={dna.name}
                className={`rounded-2xl border ${borderCls} bg-slate-900/70 p-5`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badgeCls}`}>
                    {dna.badge}
                  </span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-white">{dna.name}</h3>
                <p className="mt-0.5 font-mono text-[11px] text-slate-500">{dna.source}</p>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
                  {dna.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: TOP 16 REPEATED CONCEPTS */}
      <section id="repeats" className="mt-12 scroll-mt-32">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
              <Flame className="h-4 w-4" />
              Highest Commonality Matrix
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Top 16 Repeated Concepts Across Real Exams
            </h2>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={repeatSearch}
              onChange={(e) => setRepeatSearch(e.target.value)}
              placeholder="Filter concepts, ports, DBMS..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pr-3 pl-9 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500/50 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/70 text-xs font-semibold text-slate-400 uppercase">
                <tr>
                  <th className="px-4 py-3 text-center">#</th>
                  <th className="px-4 py-3">Concept / Question Pattern</th>
                  <th className="px-4 py-3 text-center">Observed In</th>
                  <th className="px-4 py-3">Exact Exam Answer Anchor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filteredRepeats.map((item) => (
                  <tr key={item.rank} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-center font-bold text-emerald-400">
                      {item.rank}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-100">{item.concept}</div>
                      <span className="mt-0.5 inline-block rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-block rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-300 ring-1 ring-amber-500/30">
                        {item.frequency}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs leading-relaxed text-slate-300">
                      {item.anchor}
                    </td>
                  </tr>
                ))}
                {filteredRepeats.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-sm text-slate-500">
                      No matching repeated concepts found for &ldquo;{repeatSearch}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 6: 6 CRITICAL BLIND SPOTS */}
      <section id="blind-spots" className="mt-12 scroll-mt-32">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-purple-400 uppercase">
              <ShieldAlert className="h-4 w-4" />
              Gap Analysis Across 1,476 Questions
            </div>
            <h2 className="mt-1 text-2xl font-bold text-white">
              6 Critical Blind Spots Plugged by <code className="text-purple-300">new_predicted_gap</code>
            </h2>
          </div>
          <Link
            href="/reading?datasetId=bb_ad_ict_practice_gap_filler_50"
            className="inline-flex items-center gap-1.5 rounded-xl bg-purple-500/15 px-4 py-2 text-xs font-bold text-purple-300 ring-1 ring-purple-500/30 transition-colors hover:bg-purple-500/25"
          >
            Study All 50 Gap-Filler Questions
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BLIND_SPOTS.map((spot) => {
            const Icon = spot.icon;
            return (
              <div
                key={spot.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 hover:border-purple-500/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300 ring-1 ring-rose-500/30">
                    {spot.priorCount}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{spot.title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {spot.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md bg-slate-950/80 px-2 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-slate-800"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 7: EXAM-MORNING FORMULA & FACT ANCHOR */}
      <section id="cheat-sheet" className="mt-12 scroll-mt-32">
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-emerald-400 uppercase">
            <Calculator className="h-4 w-4" />
            Dec 11 Morning Quick-Skim
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">
            Exam-Morning Formula &amp; Fact Anchor
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-emerald-400">CIDR Usable Hosts</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs text-slate-200">
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/24 = 254</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/25 = 126</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/26 = 62</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/27 = 30</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/28 = 14</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/29 = 6</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">/30 = 2</div>
              <div className="rounded-lg bg-slate-950/70 px-2.5 py-1.5">2^(32-p) - 2</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-blue-400">Must-Know Ports</h3>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-xs text-slate-200">
              {[
                'FTP 20/21',
                'SSH 22',
                'Telnet 23',
                'SMTP 25/587',
                'DNS 53',
                'DHCP 67/68',
                'HTTP 80',
                'Kerberos 88',
                'POP3 110',
                'IMAP 143',
                'SNMP 161/162',
                'BGP 179',
                'HTTPS 443',
                'RDP 3389',
              ].map((p) => (
                <span key={p} className="rounded-md bg-slate-950/80 px-2 py-1 ring-1 ring-slate-800">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-amber-400">SQL Execution Order</h3>
            <p className="mt-3 font-mono text-xs leading-relaxed text-slate-200">
              FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
            </p>
            <p className="mt-2.5 text-xs text-slate-400">
              Remember: <strong className="text-slate-200">WHERE</strong> filters rows before grouping;{' '}
              <strong className="text-slate-200">HAVING</strong> filters groups with aggregates.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-purple-400">Digital Signature vs. Encryption</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
              <li>
                <strong className="text-white">Sign:</strong> Sender&apos;s{' '}
                <span className="text-purple-300">Private Key</span> (verify with Sender&apos;s Public Key → Authenticity + Non-repudiation).
              </li>
              <li>
                <strong className="text-white">Encrypt:</strong> Receiver&apos;s{' '}
                <span className="text-emerald-300">Public Key</span> (decrypt with Receiver&apos;s Private Key → Confidentiality).
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-teal-400">OS &amp; Memory Formulas</h3>
            <ul className="mt-3 space-y-1.5 font-mono text-xs text-slate-200">
              <li>n fork() calls → 2^n - 1 new children</li>
              <li>TAT = CT - AT | WT = TAT - BT</li>
              <li>Page offset (2^k B) = k bits (4KB=12, 8KB=13)</li>
              <li>EAT = h(t + m) + (1-h)(t + 2m)</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h3 className="text-sm font-bold text-rose-400">Bank Quant Shortcuts</h3>
            <ul className="mt-3 space-y-1.5 font-mono text-xs text-slate-200">
              <li>2-yr (CI - SI) = P × (r / 100)²</li>
              <li>Markup a%, Discount b% → a - b - ab/100</li>
              <li>Clock angle = |30H - 5.5M|</li>
              <li>Equal quadratic roots → b² - 4ac = 0</li>
            </ul>
          </div>
        </div>
      </section>

      {/* REPOSITORY STATUS NOTE */}
      <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
        <div className="flex items-start gap-3">
          <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            <h3 className="font-bold text-white">Dataset Hygiene Notes</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-400">
              <li>
                <span className="font-semibold text-emerald-400">Fixed:</span>{' '}
                <code>CB_AP_31_10_2026.json</code> Q019 (previously <code>answer: null</code>) has been patched with{' '}
                <code>None of these (3)</code> so all 100 questions load cleanly in the app.
              </li>
              <li>
                <span className="font-semibold text-amber-300">Note:</span>{' '}
                <code>mock_test_02_mcq_dataset.json</code> is an exact 100/100 duplicate of{' '}
                <code>mock_test_01_mcq_dataset.json</code> (deduplicated during analysis so repeat counts stay accurate).
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
