export type BbBlockKey = 'ict_core' | 'ict_bb_modern' | 'statistics' | 'math' | 'english';

export interface PacingSlot {
  section: string;
  marks: number;
  minutes: number;
  pace: string;
  target: string;
  rule: string;
}

export interface WrittenArchetype {
  rank: number;
  title: string;
  frequency: string;
  pastExamples: string;
}

export interface SyllabusDomain17 {
  number: number;
  id: string;
  name: string;
  tier: 'S-Tier' | 'A-Tier' | 'New BB Priority';
  expectedFormat: string;
}

export interface BlockGuide {
  key: BbBlockKey;
  title: string;
  marks: string;
  timeBudget: string;
  summary: string;
  mustRead: string[];
  skipList: string[];
}

export interface BbDailyTask {
  id: string;
  block: BbBlockKey;
  label: string;
  minutes: string;
  task: string;
  deliverable: string;
}

export interface BbDayPlan {
  day: number;
  dateLabel: string;
  theme: string;
  hours: string;
  milestone: string;
  tasks: BbDailyTask[];
}

export const BB_WRITTEN_META = {
  title: 'Bangladesh Bank AD (ICT) — 200-Mark Written Master Hub',
  examDateDisplay: 'January 15, 2027',
  totalMarks: 200,
  durationMinutes: 120,
  ictMarks: 150,
  nonIctMarks: 50,
  targetMeritScore: 140,
  sprintWindow: 'Dec 31, 2026 → Jan 14, 2027 (15 Days)',
  papersAnalyzed: 8,
};

export const PACING_BLUEPRINT: PacingSlot[] = [
  {
    section: '1. ICT (17 Syllabus Domains)',
    marks: 150,
    minutes: 85,
    pace: '34 sec / mark',
    target: '105+ / 150',
    rule: 'Tables, box diagrams, uppercase SQL, 10–15 line C/C++, exact steps. Zero long paragraphs!',
  },
  {
    section: '2. General Math Problems',
    marks: 20,
    minutes: 14,
    pace: '~3.5 min / 5m Q',
    target: '16+ / 20',
    rule: 'Write formula → clean equations → boxed final answer. Guaranteed full marks!',
  },
  {
    section: '3. Fundamentals of Statistics',
    marks: 10,
    minutes: 7,
    pace: '~3.5 min / 5m Q',
    target: '8+ / 10',
    rule: 'State formula first, draw compact calculation table, round cleanly to 2 decimals.',
  },
  {
    section: '4. Focus Writing in English',
    marks: 10,
    minutes: 8,
    pace: '160–190 words',
    target: '7+ / 10',
    rule: 'Tight 3-paragraph analytical block (Thesis → 3 Data-Backed Points → Policy Way Forward).',
  },
  {
    section: '5. Bangla → English Translation',
    marks: 10,
    minutes: 6,
    pace: '5–7 sentences',
    target: '7+ / 10',
    rule: 'Active voice, formal banking/ICT diction, break long Bangla sentences cleanly.',
  },
];

export const PAST_PAPER_ARCHETYPES: WrittenArchetype[] = [
  {
    rank: 1,
    title: 'Hand-Written SQL & JOIN Output Tracing',
    frequency: '8 / 8 papers (100%)',
    pastExamples:
      'Customers & Orders INNER/LEFT/RIGHT/FULL JOIN result tables (SO IT May 24); Students+Result→Grade CGPA GROUP BY (SO IT Oct 23); 2nd highest salary & dept avg (BB AD ICT 2025).',
  },
  {
    rank: 2,
    title: 'Short C/C++ Coding Programs (10–25 lines)',
    frequency: '8 / 8 papers (100%)',
    pastExamples:
      'Prime numbers 1..n & 2D Matrix Row/Col Sum (SO IT May 24); Matrix Multiplication A×B + Avg + Max (SO IT Oct 23); Recursive Fibonacci + DP (BB AD ICT 2025).',
  },
  {
    rank: 3,
    title: 'Banking Cybersecurity & Threat Mitigation Scenarios',
    frequency: '8 / 8 papers (100%)',
    pastExamples:
      'Microfinance app hosted in data center — threats (Malware, Ransomware, DDoS, Phishing, CATO, ATM Cash-Out); Public-key Digital Signature + Hash diagram; 0-bit data loss 24×7×365 online bank.',
  },
  {
    rank: 4,
    title: 'IPv4 CIDR / VLSM Subnetting & Networking Core',
    frequency: '7 / 8 papers (88%)',
    pastExamples:
      '192.168.1.0/24 into 4 subnets (BB AD ICT 2025); OSI vs TCP/IP + PDU relationship; TCP vs UDP; TDM/FDM/WDM; OSPF/BGP/RIP.',
  },
  {
    rank: 5,
    title: 'DBMS Normalization, Indexing & Data Warehousing',
    frequency: '7 / 8 papers (88%)',
    pastExamples:
      '1NF→3NF/BCNF; "Does database indexing always make applications faster?" (NO — slows writes + storage); Database vs Data Warehouse vs Data Mining.',
  },
  {
    rank: 6,
    title: 'OOP & Software Engineering Design Cases',
    frequency: '7 / 8 papers (88%)',
    pastExamples:
      'Encapsulation & Inheritance advantages; Circle class data/methods design; Online Checkout Use-Case Diagram; Waterfall vs Agile fast-deploy scenario.',
  },
  {
    rank: 7,
    title: 'DSA Dry-Runs & Expression Conversion',
    frequency: '7 / 8 papers (88%)',
    pastExamples:
      'Infix 12/(7-3)+2 → Postfix 12 7 3 - / 2 + = 5 (Officer IT Oct 24); BST traversals; Heap; BFS/DFS; Dijkstra & Kruskal.',
  },
  {
    rank: 8,
    title: 'Data Centre, IT DRP & Business Continuity (BCDR)',
    frequency: '6 / 8 papers (75%)',
    pastExamples:
      'IT Disaster Recovery Plan & BCDR approach (BIA, RPO/RTO, alternate site, tabletop drills — SO IT May 24); Tier I–IV, PUE, UPS, Active-Active DR.',
  },
  {
    rank: 9,
    title: 'OS & Architecture Numericals (Cache, Deadlock, Gantt)',
    frequency: '6 / 8 papers (75%)',
    pastExamples:
      '16 KB Direct-Mapped Cache total bits = 150,528 bits (Officer IT Oct 24); "Can deadlock occur with 1 process?" (YES — self-deadlock on non-reentrant mutex!); CPU Gantt charts.',
  },
  {
    rank: 10,
    title: 'Digital Logic & Electronics Calculations',
    frequency: '5 / 8 papers (63%)',
    pastExamples:
      '12-bit DAC resolution over 0–3.3V = 0.806 mV (Officer IT Oct 24); 3/4-var K-Map minimization & NAND realization (BB AD ICT 2025, BB AME 2023).',
  },
  {
    rank: 11,
    title: 'AI/ML, Blockchain & Digital Banking',
    frequency: '5 / 8 papers (63%)',
    pastExamples:
      'Supervised vs Unsupervised vs RL full table (SO IT May 24); Blockchain in Business + Traditional Online Banking vs Digital Banking (SO IT Oct 23) + Dec 11 Preli LLM/MCP surge.',
  },
  {
    rank: 12,
    title: 'NEW Jan 15 Explicit Syllabus Targets (Zero/Low in Old Papers!)',
    frequency: 'CRITICAL BLIND SPOTS',
    pastExamples:
      'CBDC (Central Bank Digital Currency), Fintech & Payment Systems (RTGS/BEFTN/NPSB/BACPS/Binimoy/SWIFT ISO 20022), Secure Programming, Big Data (5 Vs/Hadoop/Spark/Kafka), Fundamentals of Statistics (10m).',
  },
];

export const SYLLABUS_17_DOMAINS: SyllabusDomain17[] = [
  { number: 1, id: 'dsa', name: 'Data Structure', tier: 'S-Tier', expectedFormat: 'Infix→Postfix, BST/Heap trace, Linked List/Stack code' },
  { number: 2, id: 'digital_algo', name: 'Digital Logic & Algorithms', tier: 'S-Tier', expectedFormat: 'K-Map + NAND, DAC/Binary math, Dijkstra/MST/Sorting table' },
  { number: 3, id: 'se', name: 'Software Engineering', tier: 'A-Tier', expectedFormat: 'Agile vs Waterfall case, Use-Case/DFD, Testing, DRE/Cyclomatic' },
  { number: 4, id: 'prog_oop', name: 'Structured & Object-Oriented Programming', tier: 'S-Tier', expectedFormat: '10–20 line C/C++ (Matrix/Prime/Fib/Palindrome), OOP/SOLID/Class design' },
  { number: 5, id: 'dbms', name: 'Database Management Systems', tier: 'S-Tier', expectedFormat: 'JOIN output tables, SQL GROUP BY/Subquery, 1NF→BCNF, Indexing trade-off' },
  { number: 6, id: 'web_cs', name: 'Client-Server Architecture & Web Programming', tier: 'A-Tier', expectedFormat: '3-tier Client-Server, REST APIs, HTTP methods/status, JWT/CORS/WebSocket' },
  { number: 7, id: 'secure_prog', name: 'Secure Programming', tier: 'New BB Priority', expectedFormat: 'Fix SQLi/XSS/CSRF code, Buffer overflow defense, Salted hash, Input validation' },
  { number: 8, id: 'cybersec', name: 'Internet, Web Technology & Cybersecurity', tier: 'S-Tier', expectedFormat: 'Symmetric vs Asymmetric, Digital Signature diagram, Banking cyber threats & WAF/IDS/IPS' },
  { number: 9, id: 'net_os', name: 'Data Communication, Networking & OS', tier: 'S-Tier', expectedFormat: 'IPv4 CIDR subnetting, OSI/TCP-IP PDU, Cache bits, SJF/RR Gantt, Deadlock' },
  { number: 10, id: 'emerging', name: 'Emerging Technologies', tier: 'A-Tier', expectedFormat: 'ML Supervised/Unsupervised/RL table, Transformer/RAG/MCP, Blockchain, IoT' },
  { number: 11, id: 'fintech', name: 'Fintech', tier: 'New BB Priority', expectedFormat: 'Traditional vs Digital Banking, Open Banking APIs, RegTech, SupTech, MFS, AI Fraud' },
  { number: 12, id: 'payment_sys', name: 'Payment Systems', tier: 'New BB Priority', expectedFormat: 'BD-RTGS, BEFTN, NPSB, BACPS/BACH, Binimoy, Bangla QR, SWIFT & ISO 20022, PCI-DSS' },
  { number: 13, id: 'big_data', name: 'Big Data', tier: 'New BB Priority', expectedFormat: '5 Vs, Hadoop HDFS/MapReduce vs Spark, Kafka, Data Lake vs Data Warehouse, ETL/ELT' },
  { number: 14, id: 'data_sec', name: 'Data Security', tier: 'New BB Priority', expectedFormat: '0-bit data loss bank design, Encryption (rest/transit/use), DLP, Tokenization, HSM, ISO 27001' },
  { number: 15, id: 'cbdc', name: 'Central Bank Digital Currency (CBDC)', tier: 'New BB Priority', expectedFormat: 'Retail vs Wholesale, Account vs Token, Two-tier model, CBDC vs Crypto vs MFS, Risks/Benefits' },
  { number: 16, id: 'data_centre', name: 'Data Centre', tier: 'S-Tier', expectedFormat: 'IT DRP & BCDR plan, Uptime Tier I–IV, PUE, Hot/Cold Aisle, UPS, RPO/RTO, Active-Active' },
  { number: 17, id: 'cloud_virt', name: 'Cloud Computing & Virtualization', tier: 'S-Tier', expectedFormat: 'IaaS/PaaS/SaaS, Type 1/2 Hypervisor, Docker vs VM, Kubernetes, Shared Responsibility' },
];

export const BLOCK_GUIDES: BlockGuide[] = [
  {
    key: 'ict_core',
    title: 'ICT Core CS (Domains #1–#6 & #9)',
    marks: '~80–90 of 150 Marks',
    timeBudget: '50 mins in exam',
    summary: 'Appeared in 100% of past papers: SQL JOINs/subqueries, 15-line C/C++ programs, Subnetting, K-Map/DAC, Cache bits, Deadlock/Gantt, Normalization, and OOP/SE design.',
    mustRead: [
      'SQL: INNER/LEFT/RIGHT/FULL JOIN result tables, GROUP BY/HAVING, 2nd highest salary, CGPA weighted query, Indexing pros/cons',
      'C/C++ Coding: Matrix Multiplication & Row/Col Sum, Prime 1..n, Recursive Fibonacci + DP, Palindrome, Binary Search, Linked List/Stack',
      'Networking & OS: IPv4 /26–/29 subnetting, OSI/TCP-IP PDU, TCP vs UDP, Direct-Mapped Cache bits, Single-process deadlock, SJF/RR Gantt',
      'Digital Logic & DSA: 3/4-var K-Map + NAND, 12-bit DAC resolution, Infix→Postfix conversion, BST/Heap, Dijkstra/Kruskal, Use-Case Diagram',
    ],
    skipList: [
      'Compiler LR(1)/LALR parsing tables & heavy 8086 assembly coding',
      'ICPC hard DP / Segment Trees / Max-Flow proofs (stick to clean 15–25 line fundamentals)',
      'Writing 3-page essays on theory—use crisp tables & diagrams to beat the 2-hour clock!',
    ],
  },
  {
    key: 'ict_bb_modern',
    title: 'ICT Banking, Security, CBDC, Big Data & Cloud (Domains #7–#8 & #10–#17)',
    marks: '~60–70 of 150 Marks',
    timeBudget: '35 mins in exam',
    summary: 'The exact merit-rank differentiator for Bangladesh Bank AD (ICT)! General CSE graduates ignore CBDC, Payment Systems, Secure Programming, Big Data, and Data Centre DRP—mastering these wins huge edge.',
    mustRead: [
      'CBDC: Retail vs Wholesale, Two-tier distribution, Account vs Token, CBDC vs Crypto vs MFS, Offline CBDC, Privacy vs AML/CFT',
      'Fintech & Payment Systems: BD-RTGS, BEFTN, NPSB, BACPS/BACH, Binimoy, Bangla QR, SWIFT ISO 20022, Open Banking, RegTech/SupTech, Traditional vs Digital Banking',
      'Secure Programming & Data Security: Parameterized SQLi fix, XSS/CSRF/Buffer Overflow fixes, 0-bit data loss 24×7×365 bank design, DLP, HSM, Tokenization, CIA Triad, Digital Signature diagram',
      'Big Data, Data Centre & Cloud: 5 Vs, Hadoop vs Spark, Data Lake vs Warehouse, BCDR/DRP (RPO/RTO), Tier I–IV, PUE, Docker vs VM, K8s, Supervised/Unsupervised/RL, Transformer/RAG',
    ],
    skipList: [
      'Deep Spark/Hadoop Java boilerplate code (conceptual architecture & diagrams only)',
      'Cryptographic mathematical proofs of RSA/ECC curves (know key size, speed, use-cases & flow diagrams)',
    ],
  },
  {
    key: 'statistics',
    title: 'Fundamentals of Statistics',
    marks: '10 Marks (5%)',
    timeBudget: '7 mins in exam',
    summary: 'Usually 2 crisp 5-mark numerical/conceptual questions. Easy 8–10/10 marks if you memorize 12 formulas and practice calculating Mean, SD, Correlation, Bayes, Z-score, and Hypothesis Testing cleanly.',
    mustRead: [
      'Central Tendency & Dispersion: Ungrouped & Grouped Mean, Median, Mode, Variance (σ²/s²), Standard Deviation (σ/s), Coefficient of Variation (CV = SD/Mean × 100%)',
      'Probability & Distributions: Conditional Probability, Bayes’ Theorem (fraud/medical test case), Binomial, Poisson, Normal Distribution (68–95–99.7 rule & Z-score)',
      'Correlation & Regression: Karl Pearson r (-1 to +1), Simple Linear Regression y = a + bx',
      'Hypothesis Testing: Null (H0) vs Alternative (H1), Level of Significance (α), p-value, Type I (False Positive) vs Type II (False Negative) Error, Z-test vs t-test vs Chi-Square',
    ],
    skipList: [
      'Multi-way ANOVA proofs, stochastic calculus, and heavy matrix econometrics',
    ],
  },
  {
    key: 'math',
    title: 'General Math Problems',
    marks: '20 Marks (10%)',
    timeBudget: '14 mins in exam',
    summary: 'Typically 4 written word problems (5 marks each). Zero ambiguity—showing clean algebraic steps guarantees 16–20/20!',
    mustRead: [
      'Set Theory (X∪Y, X∩Y, Y-X — asked in Combined Officer IT Oct 2024!) & 2/3-Set Venn Diagrams',
      'Probability (Dice sum = 7, coins, balls) & Permutations/Combinations',
      'Simple & Compound Interest (2-yr CI - SI = P(r/100)²), Profit/Loss + Marked Price Discount',
      'Time & Work / Pipes & Cisterns, Boats & Streams / Trains, Ratio/Mixture, Age Problems, Quadratic/Algebraic Identities',
    ],
    skipList: [
      'Advanced 3D calculus, trigonometric proofs, and complex Olympiad geometry',
    ],
  },
  {
    key: 'english',
    title: 'Focus Writing (10) & Bangla→English Translation (10)',
    marks: '20 Marks (10%)',
    timeBudget: '14 mins total (8m + 6m)',
    summary: 'At only 8 minutes for Focus Writing, brevity and structure beat length. Write 160–190 punchy, data-backed words on Central Banking/Fintech/AI + crisp active-voice B→E translation.',
    mustRead: [
      '6 Ready 180-Word Essays: CBDC & Digital Taka, Cashless Economy & Payment Systems, Cybersecurity in Banking, AI & Big Data in Finance, Fintech & Financial Inclusion, Inflation & Remittance',
      '8 Banking/ICT Bangla→English translation drills focusing on passive/active balance, tense control, and exact economic terms (মুদ্রাস্ফীতি=inflation, বৈদেশিক মুদ্রার রিজার্ভ=forex reserves, আর্থিক অন্তর্ভুক্তি=financial inclusion)',
    ],
    skipList: [
      'Writing 4-page essays (will steal 25 mins from your 150-mark ICT section!)',
      'English literature history or obscure GRE vocabulary',
    ],
  },
];

export const FIFTEEN_DAY_PLAN: BbDayPlan[] = [
  {
    day: 1,
    dateLabel: 'Day 1 • Dec 31 (Thu)',
    theme: 'CBDC, Fintech & Bangladesh Payment Systems (New BB Priority #1)',
    hours: '6–8 hrs',
    milestone: 'Master the 3 most unique Bangladesh Bank written topics (Items #11, #12, #15).',
    tasks: [
      { id: 'bb_d1_ict1', block: 'ict_bb_modern', label: 'ICT: CBDC Deep Dive', minutes: '2h', task: 'Write on paper: Retail vs Wholesale CBDC, Account vs Token-based, Two-tier architecture diagram, CBDC vs Crypto vs MFS table, Digital Taka benefits & monetary/privacy risks.', deliverable: '2-page CBDC written master answer' },
      { id: 'bb_d1_ict2', block: 'ict_bb_modern', label: 'ICT: Payment Systems & Fintech', minutes: '2h', task: 'Map BD-RTGS, BEFTN, NPSB, BACPS/BACH, Binimoy (IDTP), Bangla QR, SWIFT & ISO 20022; write Traditional Online Banking vs Digital Banking table + Open Banking/RegTech/SupTech.', deliverable: 'Payment Systems & Fintech summary tables' },
      { id: 'bb_d1_stats', block: 'statistics', label: 'Statistics (10m)', minutes: '1h', task: 'Learn Central Tendency & Dispersion formulas (Mean, Median, Mode, Variance, SD, CV) and solve 2 grouped/ungrouped problems by hand.', deliverable: '2 worked Mean/SD/CV solutions' },
      { id: 'bb_d1_eng', block: 'english', label: 'Focus Writing (8m Drill)', minutes: '45m', task: 'Write a strict 8-minute, 180-word Focus Essay on "Central Bank Digital Currency (CBDC): Prospects & Risks for Bangladesh" + 1 B→E banking translation.', deliverable: 'Timed 8-min Essay #1 + 1 B→E' },
    ],
  },
  {
    day: 2,
    dateLabel: 'Day 2 • Jan 1 (Fri)',
    theme: 'SQL Queries, JOIN Result Tables & DBMS Indexing (100% Repeat!)',
    hours: '6–8 hrs',
    milestone: 'Ace every SQL JOIN output trace, GROUP BY/HAVING & indexing question.',
    tasks: [
      { id: 'bb_d2_ict1', block: 'ict_core', label: 'ICT: SQL JOINs & Tracing', minutes: '2h', task: 'Solve Customers/Orders INNER, LEFT, RIGHT, FULL OUTER JOIN with exact output tables (SO IT May 24) + Students/Result→Grade weighted CGPA query (SO IT Oct 23).', deliverable: '5 hand-written SQL queries + output tables' },
      { id: 'bb_d2_ict2', block: 'ict_core', label: 'ICT: Subqueries & Indexing', minutes: '1.5h', task: 'Write 2nd highest salary, dept avg > 50k, correlated subquery, DELETE/TRUNCATE/DROP, and full answer to "Does indexing always make apps faster?" (SO IT May 24).', deliverable: 'SQL & B+ Tree indexing notes' },
      { id: 'bb_d2_math', block: 'math', label: 'General Math (20m)', minutes: '1.5h', task: 'Solve 3 past-paper math sets by hand: Set Theory (X∪Y, X∩Y, Y-X), 2-Set Venn Diagram, and 2-Dice Probability (sum=7 → 1/6).', deliverable: '3 clean written math proofs' },
      { id: 'bb_d2_eng', block: 'english', label: 'B→E Translation', minutes: '45m', task: 'Translate 2 banking/fintech Bangla passages into concise formal English in 6 minutes each.', deliverable: '2 timed B→E translations' },
    ],
  },
  {
    day: 3,
    dateLabel: 'Day 3 • Jan 2 (Sat)',
    theme: 'Light High-Yield Day: Normalization, Data Warehouse & Big Data',
    hours: '4–5 hrs (Lighter for Jan 2)',
    milestone: 'Lock down 1NF→BCNF Normalization, DB vs Data Warehouse vs Data Mining & Big Data 5 Vs.',
    tasks: [
      { id: 'bb_d3_ict1', block: 'ict_core', label: 'ICT: Normalization & ERD', minutes: '1.5h', task: 'Normalize 2 complex relations step-by-step (1NF→2NF→3NF→BCNF) + review ACID, 2PL (Growing/Shrinking), and Isolation Levels.', deliverable: '2 complete normalization walkthroughs' },
      { id: 'bb_d3_ict2', block: 'ict_bb_modern', label: 'ICT: Big Data & Warehousing', minutes: '1.5h', task: 'Write Database vs Data Warehouse vs Data Mining table (SO IT Oct 23) + Big Data 5 Vs, Hadoop HDFS/MapReduce vs Spark, Kafka, Data Lake vs Warehouse, ETL vs ELT.', deliverable: 'Big Data & Warehouse master tables' },
      { id: 'bb_d3_stats', block: 'statistics', label: 'Statistics: Probability & Bayes', minutes: '1h', task: 'Solve 2 step-by-step Conditional Probability & Bayes’ Theorem problems (banking fraud detection scenario!).', deliverable: '2 worked Bayes solutions' },
      { id: 'bb_d3_eng', block: 'english', label: 'Focus Writing #2', minutes: '30m', task: 'Write an 8-minute 180-word Focus Essay on "Big Data Analytics & AI in Modern Banking".', deliverable: 'Timed Essay #2' },
    ],
  },
  {
    day: 4,
    dateLabel: 'Day 4 • Jan 3 (Sun)',
    theme: 'Secure Programming, Cybersecurity & Banking Data Security (Items #7, #8, #14)',
    hours: '8–9 hrs',
    milestone: 'Master Secure Code fixes, Digital Signature Hash Diagram & 0-bit Data Loss online bank design.',
    tasks: [
      { id: 'bb_d4_ict1', block: 'ict_bb_modern', label: 'ICT: Secure Programming', minutes: '2.5h', task: 'Write vulnerable vs. fixed code for SQLi (Prepared Statements), XSS (Output encoding + CSP), CSRF (tokens + SameSite), Buffer Overflow (strncpy/fgets), Password Salted Hashing (Argon2/bcrypt), JWT/RBAC.', deliverable: '6 Secure Programming before/after code pairs' },
      { id: 'bb_d4_ict2', block: 'ict_bb_modern', label: 'ICT: Banking Security & 0-Bit Loss', minutes: '2.5h', task: 'Draw Public-Key Digital Signature + Hash diagram (SO IT Oct 23); write full answer for "Microfinance app threats (CATO, ATM Cash-Out, Ransomware, DDoS)" & "0-bit data loss 24×7×365 online bank" (DLP, Tokenization, HSM, Synchronous Replication).', deliverable: '2 flagship banking security case answers' },
      { id: 'bb_d4_math', block: 'math', label: 'General Math: Interest & Profit', minutes: '1.5h', task: 'Solve 4 step-by-step written problems: 2-year CI - SI, Compound Interest principal, Marked Price + Discount profit %, Selling price shift.', deliverable: '4 written finance math solutions' },
      { id: 'bb_d4_eng', block: 'english', label: 'Focus Essay #3 + B→E', minutes: '1h', task: 'Write 8-min Focus Essay on "Cybersecurity Resilience in Bangladesh’s Banking Sector" + 1 B→E translation.', deliverable: 'Essay #3 + 1 B→E' },
    ],
  },
  {
    day: 5,
    dateLabel: 'Day 5 • Jan 4 (Mon)',
    theme: 'Data Centre, IT DRP/BCDR, Cloud Computing & Virtualization (Items #16–#17)',
    hours: '8–9 hrs',
    milestone: 'Master Tier I–IV, PUE, IT DRP/BCDR 7-step plan, Hypervisors, Docker vs VM & Kubernetes.',
    tasks: [
      { id: 'bb_d5_ict1', block: 'ict_bb_modern', label: 'ICT: Data Centre & IT DRP', minutes: '2.5h', task: 'Write complete 7-step IT Disaster Recovery & BCDR plan (SO IT May 24 Q19), Uptime Tier I–IV table, PUE formula, Hot/Cold Aisle, UPS/Generator N+1 vs 2N, RPO vs RTO, Hot/Warm/Cold Sites, Active-Active vs Active-Passive.', deliverable: 'Data Centre & BCDR written pack' },
      { id: 'bb_d5_ict2', block: 'ict_bb_modern', label: 'ICT: Cloud & Virtualization', minutes: '2.5h', task: 'Write IaaS/PaaS/SaaS table, Public/Private/Hybrid cloud for banks, Shared Responsibility Model, Type 1 vs Type 2 Hypervisor, Docker vs VM, Kubernetes Pods/Services, Data Residency & Vendor Lock-in.', deliverable: 'Cloud & Virtualization comparison tables' },
      { id: 'bb_d5_stats', block: 'statistics', label: 'Statistics: Distributions', minutes: '1.5h', task: 'Practice Binomial, Poisson & Normal Distribution (Z-score & 68–95–99.7 rule) with 3 worked numerical problems.', deliverable: '3 worked distribution problems' },
      { id: 'bb_d5_eng', block: 'english', label: 'Focus Essay #4', minutes: '1h', task: 'Write 8-min Focus Essay on "Cloud Adoption and Data Sovereignty in Central Banking".', deliverable: 'Timed Essay #4' },
    ],
  },
  {
    day: 6,
    dateLabel: 'Day 6 • Jan 5 (Tue)',
    theme: 'Structured & OOP Programming (C/C++ Past-Paper Coding Marathon)',
    hours: '8–9 hrs',
    milestone: 'Hand-write every real Bank IT C/C++ program (Matrix, Prime, Fibonacci, OOP Class Design) fast.',
    tasks: [
      { id: 'bb_d6_ict1', block: 'ict_core', label: 'ICT: C/C++ Matrix & Prime Code', minutes: '2.5h', task: 'Write cleanly on paper: (1) 2D Matrix Row & Col Sum (SO IT May 24), (2) Matrix Multiplication A×B + Avg + Max (SO IT Oct 23), (3) Prime numbers 1..n, (4) Recursive Fibonacci + DP Memoization (BB AD ICT 2025).', deliverable: '4 complete hand-written C/C++ programs' },
      { id: 'bb_d6_ict2', block: 'ict_core', label: 'ICT: OOP Design & SOLID', minutes: '2.5h', task: 'Write Encapsulation & Inheritance advantages (Officer IT Oct 24), Circle class attributes/methods design (Q9), Compile-time vs Runtime Polymorphism (virtual), Abstract vs Interface, SOLID (SRP/OCP/LSP) & Observer/Singleton.', deliverable: 'OOP class design + SOLID pack' },
      { id: 'bb_d6_math', block: 'math', label: 'General Math: Work, Pipes & Boats', minutes: '1.5h', task: 'Solve 4 written problems: Pipes & Cisterns, Men/Boys Time & Work, Boats & Streams, Train crossing bridge.', deliverable: '4 worked speed/work solutions' },
      { id: 'bb_d6_eng', block: 'english', label: 'B→E Translation Drill', minutes: '1h', task: 'Complete 2 formal economic/central-bank Bangla→English translations in 6 mins each.', deliverable: '2 timed B→E translations' },
    ],
  },
  {
    day: 7,
    dateLabel: 'Day 7 • Jan 6 (Wed)',
    theme: 'Data Structures & Algorithms (Infix→Postfix, Trees, Graphs & Sorting)',
    hours: '8–9 hrs',
    milestone: 'Nail expression conversion, BST/Heap/Graph dry-runs, and Big-O complexity proofs.',
    tasks: [
      { id: 'bb_d7_ict1', block: 'ict_core', label: 'ICT: Stack, Postfix & Trees', minutes: '2.5h', task: 'Solve Infix 12/(7-3)+2 → Postfix & evaluate (Officer IT Oct 24 Q3), Stack/Queue array code, Reverse Singly Linked List, BST insertion & In/Pre/Post-order traversals, AVL vs BST, Heap Priority Queue.', deliverable: '5 hand-written DSA traces & functions' },
      { id: 'bb_d7_ict2', block: 'ict_core', label: 'ICT: Graphs, Sorting & DP', minutes: '2.5h', task: 'Compare BFS vs DFS (back edge cycle), trace Dijkstra & Kruskal/Prim MST, write complete Sorting Complexity Table (Merge, Quick, Heap, Insertion, Bubble), Greedy vs Dynamic Programming (0/1 Knapsack & Coin Change).', deliverable: 'Graph traces + Sorting & DP tables' },
      { id: 'bb_d7_stats', block: 'statistics', label: 'Statistics: Correlation & Regression', minutes: '1.5h', task: 'Compute Karl Pearson Correlation Coefficient (r) and Simple Linear Regression line y = a + bx on a 5-point dataset by hand.', deliverable: 'Worked Correlation & Regression solution' },
      { id: 'bb_d7_eng', block: 'english', label: 'Focus Essay #5', minutes: '1h', task: 'Write 8-min Focus Essay on "Building a Cashless Economy in Bangladesh: Prospects & Hurdles".', deliverable: 'Timed Essay #5' },
    ],
  },
  {
    day: 8,
    dateLabel: 'Day 8 • Jan 7 (Thu)',
    theme: 'Digital Logic, K-Map, Electronics & Computer Architecture Cache Math',
    hours: '8–9 hrs',
    milestone: 'Master every hardware/logic calculation seen in BB AD ICT 2025, BB AME 2023 & Officer IT 2024.',
    tasks: [
      { id: 'bb_d8_ict1', block: 'ict_core', label: 'ICT: K-Map & Digital Logic', minutes: '2.5h', task: 'Solve 2 K-Maps (3-var & 4-var SOP minimization) + NAND-only realization, De Morgan’s Laws, Half/Full Adder truth tables & circuits, 4:1/16:1 MUX, JK/D/T Flip-Flops, Combinational vs Sequential.', deliverable: '2 K-Maps + logic circuit diagrams' },
      { id: 'bb_d8_ict2', block: 'ict_core', label: 'ICT: DAC, Cache Bits & COA', minutes: '2.5h', task: 'Solve 12-bit DAC resolution (3.3V/4096 = 0.806 mV), Direct-Mapped Cache total bits (16 KB, 4-word block → 150,528 bits — Officer IT Oct 24 Q6!), 2’s complement overflow, Hex shift, Write-Back vs Write-Through, Pipelining hazards, RAID 0/1/5/6/10.', deliverable: 'Exact solved COA numericals' },
      { id: 'bb_d8_math', block: 'math', label: 'General Math: Ratio, Mixture & Age', minutes: '1.5h', task: 'Solve 4 written problems: Milk-water mixture, Office ratio join, Father-son age ratio, Average overlap.', deliverable: '4 written math solutions' },
      { id: 'bb_d8_eng', block: 'english', label: 'B→E Translation Drill', minutes: '1h', task: 'Complete 2 ICT/governance Bangla→English translations under 6 mins each.', deliverable: '2 timed B→E translations' },
    ],
  },
  {
    day: 9,
    dateLabel: 'Day 9 • Jan 8 (Fri)',
    theme: 'Data Communication, Networking, IPv4 Subnetting & Multiplexing',
    hours: '8–9 hrs',
    milestone: 'Solve any CIDR/VLSM subnetting problem in <3 mins & master OSI/TCP-IP PDU, Routing & TDM/FDM.',
    tasks: [
      { id: 'bb_d9_ict1', block: 'ict_core', label: 'ICT: Subnetting & Routing', minutes: '2.5h', task: 'Solve 3 CIDR/VLSM subnetting tables (192.168.1.0/24 → 4 subnets; VLSM for 100/50/25/10 hosts; 172.16.45.200/20), compare RIP vs OSPF vs BGP, IPv4 ARP vs IPv6 NDP, NAT & VLAN.', deliverable: '3 subnetting tables + routing comparison' },
      { id: 'bb_d9_ict2', block: 'ict_core', label: 'ICT: OSI PDU, TCP & Multiplexing', minutes: '2.5h', task: 'Draw OSI vs TCP/IP + PDU relationship (Data/Segment/Packet/Frame/Bit — SO IT Oct 23), TCP 3-way handshake & Slow Start/Congestion Avoidance, TCP vs UDP, TDM vs FDM vs WDM, Shannon Capacity & PCM bitrate.', deliverable: 'Networking diagram & formula sheet' },
      { id: 'bb_d9_stats', block: 'statistics', label: 'Statistics: Hypothesis Testing', minutes: '1.5h', task: 'Master Null/Alt Hypothesis, α, p-value, Type I vs Type II Error table, Z-test vs t-test, and solve 1 Z-test + 1 Chi-Square Goodness-of-Fit problem.', deliverable: '2 hypothesis test solutions + error table' },
      { id: 'bb_d9_eng', block: 'english', label: 'Focus Essay #6', minutes: '1h', task: 'Write 8-min Focus Essay on "Tackling Inflation and Strengthening Macroeconomic Stability in Bangladesh".', deliverable: 'Timed Essay #6' },
    ],
  },
  {
    day: 10,
    dateLabel: 'Day 10 • Jan 9 (Sat)',
    theme: 'Operating Systems, Software Engineering, Client-Server & Web APIs',
    hours: '8–9 hrs',
    milestone: 'Close all remaining syllabus domains: OS Gantt/Deadlock, SE Use-Case/Testing & Web/REST.',
    tasks: [
      { id: 'bb_d10_ict1', block: 'ict_core', label: 'ICT: OS Scheduling, Deadlock & Linux', minutes: '2.5h', task: 'Draw FCFS/SJF/RR/Priority Gantt charts, answer "Can deadlock occur with 1 process?" (YES — self-deadlock on non-reentrant lock!), Banker’s safe state, Paging vs Segmentation, TLB EAT, fork(), Mutex vs Semaphore, Linux chmod/umask.', deliverable: 'OS numericals + deadlock case' },
      { id: 'bb_d10_ict2', block: 'ict_core', label: 'ICT: SE Design & Client-Server Web', minutes: '2.5h', task: 'Draw Online Checkout Use-Case Diagram (Officer IT Oct 24 Q8), Agile vs Waterfall fast-deploy case (SO IT May 24 Q23), Verification vs Validation, Stub vs Driver, DRE & Cyclomatic Complexity; 3-Tier Client-Server, REST/GraphQL/gRPC, HTTP status codes, JWT, CORS, WebSocket.', deliverable: 'Use-Case diagram + SE & Web pack' },
      { id: 'bb_d10_math', block: 'math', label: 'General Math: Algebra & Geometry', minutes: '1.5h', task: 'Solve 4 written problems: Algebraic identity (a+b, a²+b²), Quadratic equal roots, Logarithms, Inscribed square/rectangle geometry.', deliverable: '4 written algebra/geometry solutions' },
      { id: 'bb_d10_eng', block: 'english', label: 'B→E Translation Drill', minutes: '1h', task: 'Complete 2 banking/macroeconomic Bangla→English translations in 6 mins each.', deliverable: '2 timed B→E translations' },
    ],
  },
  {
    day: 11,
    dateLabel: 'Day 11 • Jan 10 (Sun)',
    theme: 'Emerging Tech (AI/ML/LLM/Blockchain/IoT) + Full 17-Domain Sweep',
    hours: '8 hrs',
    milestone: 'Verify zero blind spots across all 17 official ICT domains before Mock Day.',
    tasks: [
      { id: 'bb_d11_ict1', block: 'ict_bb_modern', label: 'ICT: AI, LLM & Blockchain', minutes: '2.5h', task: 'Write full Supervised vs Unsupervised vs RL table (SO IT May 24 Q24), Transformer/Self-Attention/RAG/Hallucination/MCP (JSON-RPC 2.0), Blockchain working + 5 business benefits (SO IT Oct 23), IoT & Edge Computing.', deliverable: 'Emerging Tech written pack' },
      { id: 'bb_d11_ict2', block: 'ict_core', label: 'ICT: 17-Domain Audit Sweep', minutes: '2.5h', task: 'Open Tab 2 ("150-Mark ICT Bank") and filter through all 17 official domains; flag any topic where you cannot write 5 crisp bullet points from memory.', deliverable: 'Zero-gap audit checklist across 17 domains' },
      { id: 'bb_d11_stats', block: 'statistics', label: 'Statistics Formula Drill', minutes: '1.5h', task: 'Write all 12 Statistics formulas from blank paper without peeking and re-solve 1 SD + 1 Bayes + 1 Correlation problem fast.', deliverable: 'Blank-paper Statistics formula sheet' },
      { id: 'bb_d11_math', block: 'math', label: 'General Math Speed Set', minutes: '1.5h', task: 'Solve 4 mixed Bank Written math problems strictly inside 14 minutes (3.5 mins each!).', deliverable: 'Timed 14-min 20-mark Math drill' },
    ],
  },
  {
    day: 12,
    dateLabel: 'Day 12 • Jan 11 (Mon)',
    theme: 'FULL 200-MARK TIMED WRITTEN MODEL TEST (STRICT 2 HOURS!)',
    hours: '6–7 hrs',
    milestone: 'Survive the brutal 200-marks-in-120-minutes clock on paper and self-grade honestly.',
    tasks: [
      { id: 'bb_d12_ict1', block: 'ict_core', label: 'Mock: ICT 150 Marks (85 mins)', minutes: '85 mins', task: 'Switch to Tab 4 ("200-Mark Model Test"), print or display it, start the strict 120-min timer, and write Q1–Q15 (150 marks) completely by hand!', deliverable: 'Hand-written 150-mark ICT script' },
      { id: 'bb_d12_eng', block: 'english', label: 'Mock: Focus + B→E (14 mins)', minutes: '14 mins', task: 'Complete Q16 (Focus Writing, 8 mins) and Q17 (B→E Translation, 6 mins) inside the same 2-hour sitting.', deliverable: 'Timed English 20-mark script' },
      { id: 'bb_d12_stats', block: 'statistics', label: 'Mock: Statistics 10m (7 mins)', minutes: '7 mins', task: 'Solve Q18 & Q19 (10 marks) inside the 2-hour sitting.', deliverable: 'Timed Statistics 10-mark script' },
      { id: 'bb_d12_math', block: 'math', label: 'Mock: Math 20m (14m) + Audit', minutes: '14m + review', task: 'Solve Q20–Q23 (20 marks), reveal all Model Answers in Tab 4, enter honest scores, and identify which sections ran over time!', deliverable: 'Total X / 200 score vs. 140+ target' },
    ],
  },
  {
    day: 13,
    dateLabel: 'Day 13 • Jan 12 (Tue)',
    theme: 'Surgical Weak-Spot Patching (Post-Mock Diagnostics)',
    hours: '8 hrs',
    milestone: 'Fix every question scored <70% in the 200-mark mock and tighten answer conciseness.',
    tasks: [
      { id: 'bb_d13_ict1', block: 'ict_core', label: 'Patch Core CS Weak Spots', minutes: '2.5h', task: 'Re-write by hand any SQL, C/C++, K-Map, Cache, Subnetting, or Gantt question where you lost marks or took >6 minutes.', deliverable: 'Fast, clean re-written solutions' },
      { id: 'bb_d13_ict2', block: 'ict_bb_modern', label: 'Patch BB-Specific Domains', minutes: '2.5h', task: 'Tighten your CBDC, Payment Systems, Secure Programming, Big Data, Data Security, and Data Centre DRP bullet templates so each takes <5 mins to write.', deliverable: '5-minute bullet templates for BB topics' },
      { id: 'bb_d13_stats', block: 'statistics', label: 'Patch Statistics & Math', minutes: '2h', task: 'Re-solve your 2 weakest Statistics & 3 weakest Math problem types cleanly on paper.', deliverable: 'Zero errors on repeat numericals' },
      { id: 'bb_d13_eng', block: 'english', label: 'Polish English Speed', minutes: '1h', task: 'Write 1 fresh 8-min Focus Essay + 1 fresh 6-min B→E translation under a stopwatch.', deliverable: 'Sub-14-min 20-mark English execution' },
    ],
  },
  {
    day: 14,
    dateLabel: 'Day 14 • Jan 13 (Wed)',
    theme: 'High-Speed Past-Paper Rapid Fire + Mini Timed Sectionals',
    hours: '7 hrs',
    milestone: 'Lock in automatic recall of all 12 recurring past-paper archetypes.',
    tasks: [
      { id: 'bb_d14_ict1', block: 'ict_core', label: '45-Min ICT Core Speed Sprint', minutes: '2h', task: 'Pick 8 questions from Tab 2 (1 SQL, 1 C code, 1 Subnet, 1 K-Map/DAC, 1 Cache/Gantt, 1 Normalization, 1 Postfix/Tree, 1 SE/OOP) and finish all 8 in 45 mins flat.', deliverable: '45-min speed calibration' },
      { id: 'bb_d14_ict2', block: 'ict_bb_modern', label: '30-Min Banking IT Speed Sprint', minutes: '2h', task: 'Write 5-minute structured answers for: CBDC, BD Payment Systems, Secure Coding SQLi/XSS, 0-Bit Loss Banking DRP, Big Data 5Vs/Spark.', deliverable: 'Crisp high-density banking answers' },
      { id: 'bb_d14_stats', block: 'statistics', label: '21-Min Stats + Math Sprint', minutes: '1.5h', task: 'Solve 2 Statistics (7 mins) + 4 Math (14 mins) back-to-back under a strict 21-minute stopwatch.', deliverable: 'Exact exam-speed numerical run' },
      { id: 'bb_d14_eng', block: 'english', label: 'Revise All 6 Essays & Vocab', minutes: '1.5h', task: 'Skim all 6 Focus Essay skeletons & key Bangladesh Bank economic vocabulary in Tab 3.', deliverable: 'Instant essay hooks memorized' },
    ],
  },
  {
    day: 15,
    dateLabel: 'Day 15 • Jan 14 (Thu — Exam Eve)',
    theme: 'Light Formula & Diagram Skim + Peak Rest Before Jan 15',
    hours: '4–5 hrs (Stop by 8 PM!)',
    milestone: 'Zero new heavy topics—enter the Jan 15 exam hall sharp, fast, and rested!',
    tasks: [
      { id: 'bb_d15_ict1', block: 'ict_core', label: 'Skim Core Formulas & Code', minutes: '1.5h', task: 'Skim CIDR block sizes, SQL execution order, Cache bit formula, DAC formula, Sorting complexities, and 4 C/C++ code patterns.', deliverable: 'Visual memory locked' },
      { id: 'bb_d15_ict2', block: 'ict_bb_modern', label: 'Skim CBDC, Payment & DRP', minutes: '1.5h', task: 'Skim CBDC table, BD-RTGS/BEFTN/NPSB/BACPS/Binimoy/ISO 20022, Digital Signature diagram, OWASP fixes, Tier I–IV, PUE, RPO/RTO.', deliverable: 'Banking ICT facts razor-sharp' },
      { id: 'bb_d15_stats', block: 'statistics', label: 'Skim Statistics & Math Formulas', minutes: '1h', task: 'Review the 12 Statistics formulas & 10 General Math shortcuts in Tab 3.', deliverable: 'Formula anchor fresh' },
      { id: 'bb_d15_eng', block: 'english', label: 'Logistics & 2-Hour Pacing Check', minutes: '30m', task: 'Pack Admit Card, NID, 3 fast-gliding black ballpoint pens, ruler (for crisp tables!), non-programmable calculator (if permitted per admit card), and analog watch. Sleep 8 hours!', deliverable: 'Ready to dominate Jan 15!' },
    ],
  },
];
