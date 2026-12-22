export type SubjectKey = 'cse' | 'bangla' | 'english' | 'gk';

export interface MarksScenario {
  name: string;
  badge: string;
  total: number;
  duration: string;
  viva: number;
  breakdown: { label: string; marks: number; pct: string; target: string }[];
  note: string;
}

export interface PastQuestion2019 {
  number: number;
  question: string;
  category: string;
  styleSignal: string;
  bookCorrection?: string;
}

export interface StudyTopicItem {
  title: string;
  priority: 'S-Tier' | 'A-Tier' | 'B-Tier';
  expectedQuestions: string[];
  studyTip: string;
}

export interface WrittenCaseItem {
  title: string;
  tag: string;
  scenario: string;
  keyAnswerPoints: string[];
}

export interface SkipItem {
  topic: string;
  reason: string;
}

export interface DatasetWarmupLink {
  label: string;
  datasetId: string;
  mode: 'reading' | 'quiz';
}

export interface SubjectGuide {
  key: SubjectKey;
  title: string;
  marks: number;
  targetMarks: number;
  sharePct: string;
  dailyTime: string;
  accent: 'emerald' | 'amber' | 'blue' | 'purple';
  overview: string;
  mustRead: StudyTopicItem[];
  cases: WrittenCaseItem[];
  skipList: SkipItem[];
  warmupLinks: DatasetWarmupLink[];
}

export interface DailyTask {
  id: string;
  subject: SubjectKey;
  subjectLabel: string;
  duration: string;
  task: string;
  deliverable: string;
}

export interface DayPlan {
  day: number;
  dateLabel: string;
  theme: string;
  totalHours: string;
  milestone: string;
  tasks: DailyTask[];
}

export const EXAM_META = {
  post: 'Assistant Programmer (Grade-9)',
  organization: 'Bangladesh Hi-Tech Park Authority (BHTPA)',
  examDateIso: '2027-01-02',
  examDateDisplay: 'January 2, 2027',
  totalSeats: 8,
  format: 'Full Written Exam + Viva Voce',
  primaryMarks: 170,
  top8TargetMarks: 124,
  previousExamTaker: 'BUET (01.10.2019)',
};

export const MARKS_SCENARIOS: MarksScenario[] = [
  {
    name: 'Scenario A — Circular Grade-9 Standard (Most Likely)',
    badge: 'Matches Civil / EEE / General',
    total: 170,
    duration: '2.5 – 3 Hours',
    viva: 30,
    breakdown: [
      { label: 'Bangla Written', marks: 45, pct: '26.5%', target: '30+ / 45' },
      { label: 'English Written', marks: 45, pct: '26.5%', target: '32+ / 45' },
      { label: 'CSE Technical (AP)', marks: 50, pct: '29.4%', target: '40+ / 50' },
      { label: 'GK & BHTPA Affairs', marks: 30, pct: '17.6%', target: '22+ / 30' },
    ],
    note: 'Notice: Bangla (45) + English (45) + GK (30) = 120 marks (70.6% of total!). Your 2019 BUET paper had 7 CSE questions (~7 marks each ≈ 50 marks), directly aligning with this 50-mark Technical slot.',
  },
  {
    name: 'Scenario B — 100-Mark BHTPA / BUET Fallback',
    badge: 'Secondary Possibility',
    total: 100,
    duration: '90 – 120 Mins',
    viva: 10,
    breakdown: [
      { label: 'Bangla Written', marks: 25, pct: '25%', target: '18+ / 25' },
      { label: 'English Written', marks: 25, pct: '25%', target: '19+ / 25' },
      { label: 'CSE Technical (AP)', marks: 35, pct: '35%', target: '29+ / 35' },
      { label: 'GK & ICT Affairs', marks: 15, pct: '15%', target: '12+ / 15' },
    ],
    note: 'If the paper is scaled to 100 marks (typically 50% pass floor), the exact same 4-subject syllabus applies—just write tighter answers (1 page per essay, concise tables in CSE) to beat the 90-minute clock.',
  },
];

export const BUET_2019_QUESTIONS: PastQuestion2019[] = [
  {
    number: 1,
    question: 'Write some names of cyber attacks.',
    category: 'Cyber Security',
    styleSignal: 'Categorized bullet list (8–10 attacks) + 1-line definition each.',
  },
  {
    number: 2,
    question: 'Write five names of supervised machine learning algorithms.',
    category: 'AI / Machine Learning',
    styleSignal: 'Clean list distinguishing Regression vs. Classification supervised models.',
    bookCorrection:
      'CRITICAL BOOK ERROR in bhtpa-1.png: Optimal IT swapped K-Means and KNN! K-Nearest Neighbors (KNN) is SUPERVISED; K-Means is UNSUPERVISED. Never mix these up in front of a BUET examiner!',
  },
  {
    number: 3,
    question: 'Give real examples of Two-Factor Authentication (2FA).',
    category: 'Cyber Security',
    styleSignal: 'Explain the 3 factor types (Knowledge, Possession, Inherence) + 4 real examples (ATM card+PIN, Banking OTP, Authenticator app, Biometric+PIN).',
  },
  {
    number: 4,
    question: 'Write the difference between symmetric and asymmetric cryptography.',
    category: 'Cryptography',
    styleSignal: 'Classic BUET 2-column comparison table (Keys, Speed, Key Size, Security Goals, Examples: AES/DES vs RSA/ECC/DH).',
  },
  {
    number: 5,
    question: 'What is A* algorithm?',
    category: 'AI / Informed Search',
    styleSignal: 'State f(n) = g(n) + h(n), define admissible heuristic, and show a 4-node graph trace.',
  },
  {
    number: 6,
    question: 'What is Blockchain process?',
    category: 'Emerging Tech',
    styleSignal: 'Draw linked blocks (Genesis → Block 1 → Block 2) showing Data + Hash + Previous Hash and explain tamper invalidation.',
  },
  {
    number: 7,
    question: 'What is First-Order Logic (FOL)?',
    category: 'AI / Discrete Math',
    styleSignal: 'Define predicates, terms, universal (∀) and existential (∃) quantifiers with a concrete example like ∀x (Student(x) → Smart(x)).',
    bookCorrection:
      'IMPRECISION in bhtpa-5.png: The book claims a predicate can only refer to a single subject. In reality, FOL supports n-ary predicates (e.g., Parent(x, y), Greater(x, y)) — stating this accurately earns full marks!',
  },
];

export const BUET_WRITING_RULES = [
  {
    title: 'Tables Win Comparison Questions',
    detail: 'Never write prose paragraphs for "Difference between X and Y". Draw a clean 3-column table (Basis | X | Y) with 5–6 sharp criteria + 1 Examples row.',
  },
  {
    title: 'Draw 30-Second Diagrams',
    detail: 'Block chains, TCP 3-way handshake, ER diagrams, Process state transitions, Gantt charts, and A* trees instantly raise scores by 20–30%.',
  },
  {
    title: 'Add Complexity & Edge Cases to Code',
    detail: 'For every 10–15 line C/C++/Python snippet, handle edge cases (n <= 1, empty list, NULL) and add a 1-line Time & Space Complexity footer (e.g., Time: O(log n), Space: O(1)).',
  },
  {
    title: 'Zero-Blank Partial-Mark Rule',
    detail: 'With only 8 seats, leaving a 7-mark question blank is fatal. Even if unsure, write the clean definition, formula/syntax, and 2 real-world examples for 3–4 rescue marks.',
  },
];

export const SUBJECT_GUIDES: SubjectGuide[] = [
  {
    key: 'cse',
    title: 'CSE Technical (Assistant Programmer)',
    marks: 50,
    targetMarks: 40,
    sharePct: '29.4%',
    dailyTime: '3.5 – 4 hrs / day (Pen & Paper!)',
    accent: 'emerald',
    overview:
      'Your CSE foundation is already warm from the Dec 11 BB AD (ICT) exam. Over the next 10 days, shift strictly from MCQ recognition to pen-and-paper written execution: comparison tables, hand-written SQL, 10–15 line C/C++ snippets, CIDR subnetting, scheduling Gantt charts, and AI/Security diagrams.',
    mustRead: [
      {
        title: '1. Cyber Security & Cryptography (3/7 Qs in 2019!)',
        priority: 'S-Tier',
        expectedQuestions: [
          'Difference between Symmetric & Asymmetric Cryptography (with AES/RSA examples)',
          'Explain Digital Signature creation & verification flow with diagram (Non-repudiation)',
          'Types of Cyber Attacks (SQLi, XSS, CSRF, DDoS, MITM, Phishing, Ransomware, Zero-Day) & Prevention',
          'Real-world 2FA/MFA examples, CIA Triad, Firewall vs IDS vs IPS, Zero Trust Architecture',
        ],
        studyTip: 'Always mention Parameterized Queries for SQLi and Salted Hashing (bcrypt/Argon2) for password storage.',
      },
      {
        title: '2. AI, Machine Learning & Emerging Tech (4/7 Qs in 2019 + 7 Qs on Dec 11!)',
        priority: 'S-Tier',
        expectedQuestions: [
          'Supervised vs Unsupervised vs Reinforcement Learning (table + 5 accurate algorithms each)',
          'A* Search Algorithm: f(n) = g(n) + h(n), admissibility, and step-by-step shortest path trace',
          'First-Order Logic (FOL) vs Propositional Logic with quantifiers (∀, ∃)',
          'Blockchain block structure (Genesis block, Previous Hash, immutability) & smart contracts',
          'Modern 2026 GenAI: Transformer/Self-Attention, LLM Hallucination, RAG, Overfitting vs Underfitting, Precision/Recall/F1',
        ],
        studyTip: 'Fix the Optimal IT book error permanently: KNN = Supervised, K-Means = Unsupervised.',
      },
      {
        title: '3. DBMS, SQL Query Writing & Normalization',
        priority: 'S-Tier',
        expectedQuestions: [
          'Write SQL queries: 2nd highest salary, GROUP BY + HAVING aggregate filter, INNER/LEFT JOIN, self-join, subquery',
          'Normalize a given unnormalized table step-by-step: 1NF → 2NF → 3NF → BCNF',
          'Draw an ER Diagram and map 1:N / M:N relationships to relational tables',
          'Compare DELETE vs TRUNCATE vs DROP; Primary vs Unique vs Foreign Key; ACID properties & Isolation Levels',
        ],
        studyTip: 'Write SQL clauses in uppercase (`SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`) with semicolons—BUET graders love clean SQL syntax.',
      },
      {
        title: '4. Short C/C++ Coding & OOP Principles',
        priority: 'S-Tier',
        expectedQuestions: [
          'Write 10–15 line C/C++ functions: Palindrome, Prime check, Fibonacci, Binary Search, Reverse Linked List, Stack push/pop',
          '4 Pillars of OOP with short C++/Java code snippet (Encapsulation, Inheritance, Polymorphism, Abstraction)',
          'Compile-time (Overloading) vs Runtime (Virtual Function Overriding) Polymorphism; Abstract Class vs Interface',
          'SOLID Principles (especially SRP, OCP, LSP) & Design Patterns (Singleton, Factory, Observer)',
        ],
        studyTip: 'Keep every function self-contained, indented neatly, and finish with Time/Space Complexity.',
      },
      {
        title: '5. Computer Networks & IPv4 Subnetting',
        priority: 'A-Tier',
        expectedQuestions: [
          'Subnet a /24 or /26 block into N subnets (Mask, Network ID, Usable Host Range, Broadcast IP)',
          'Compare OSI vs TCP/IP model; TCP vs UDP; Switch vs Router; IPv4 vs IPv6 (ARP vs NDP)',
          'TCP 3-Way Handshake diagram; HTTP vs HTTPS (TLS); DNS resolution & troubleshooting',
          'Routing Protocols: Distance-Vector (RIP) vs Link-State (OSPF) vs Path-Vector (BGP)',
        ],
        studyTip: 'Memorize block sizes: /25=128, /26=64, /27=32, /28=16, /29=8, /30=4 so subnetting takes 90 seconds.',
      },
      {
        title: '6. Operating Systems, Linux, Cloud & DevOps',
        priority: 'A-Tier',
        expectedQuestions: [
          'CPU Scheduling Gantt chart + Avg Waiting Time & Turnaround Time (FCFS, SJF, RR, Priority)',
          'Deadlock (4 Coffman conditions, Banker’s Algorithm, Prevention/Avoidance) & Starvation (Aging)',
          'Process vs Thread; Paging vs Segmentation; Virtual Memory & Thrashing',
          'Docker vs VM; Kubernetes orchestration; RAID 0/1/5/6/10; Incremental vs Differential Backup; Hot/Warm/Cold Site; Linux chmod octal',
        ],
        studyTip: 'Draw a neat box Gantt chart with exact timestamps underneath (0, 3, 7, 12...) for full credit.',
      },
      {
        title: '7. DSA & Software Engineering Short Written',
        priority: 'A-Tier',
        expectedQuestions: [
          'BST insertion + Inorder/Preorder/Postorder traversal; Postfix expression evaluation using Stack',
          'BFS vs DFS; Dijkstra vs Kruskal/Prim MST; Sorting complexity comparison table (Merge, Quick, Heap, Bubble)',
          'SDLC models (Waterfall vs Agile/Scrum vs Spiral); Verification vs Validation; Black-box vs White-box; Stub vs Driver; DRE formula',
        ],
        studyTip: 'Include a small 4-row complexity table whenever comparing sorting or searching algorithms.',
      },
      {
        title: '8. Written Quantitative Math Safety Net (in case 10 marks are Math)',
        priority: 'B-Tier',
        expectedQuestions: [
          'Simple & Compound Interest (CI - SI for 2 yrs), Profit/Loss + Discount, Pipes & Cisterns, Age Ratios, Probability & Permutations',
        ],
        studyTip: 'Spend 1 hour on Day 9 reviewing step-by-step written math formatting (Let x = ...).',
      },
    ],
    cases: [
      {
        title: 'Case 1: Hand-Written SQL Schema & 3 Queries',
        tag: 'DBMS High-Yield',
        scenario:
          'Given Employees(emp_id, name, dept_id, salary, manager_id) and Departments(dept_id, dept_name): find (a) 2nd highest distinct salary, (b) departments with avg salary > 60,000, (c) departments having zero employees.',
        keyAnswerPoints: [
          '(a) SELECT MAX(salary) FROM Employees WHERE salary < (SELECT MAX(salary) FROM Employees);',
          '(b) SELECT d.dept_name, AVG(e.salary) FROM Departments d JOIN Employees e ON d.dept_id = e.dept_id GROUP BY d.dept_name HAVING AVG(e.salary) > 60000;',
          '(c) SELECT d.dept_name FROM Departments d LEFT JOIN Employees e ON d.dept_id = e.dept_id WHERE e.emp_id IS NULL;',
        ],
      },
      {
        title: 'Case 2: IPv4 CIDR Subnetting Table (BUET Classic)',
        tag: 'Networking Calculation',
        scenario: 'Divide 192.168.50.0/24 into 4 equal subnets for 4 wings of a Hi-Tech Park.',
        keyAnswerPoints: [
          'Borrow 2 host bits (2^2 = 4 subnets) → new mask /26 (255.255.255.192), block size = 64, 62 usable hosts each.',
          'Subnets: .0–.63 (usable .1–.62), .64–.127 (usable .65–.126), .128–.191 (usable .129–.190), .192–.255 (usable .193–.254).',
        ],
      },
      {
        title: 'Case 3: A* Shortest Path Graph Dry-Run (2019 Exact Type)',
        tag: 'AI Search',
        scenario: 'Start node P to Goal T with edge weights and heuristic table h(n); expand lowest f(n) = g(n) + h(n) at each step.',
        keyAnswerPoints: [
          'Always show Open Set / priority table: f(n) = g(n) + h(n) at every expansion.',
          'State why A* is optimal when h(n) is admissible (never overestimates true remaining cost).',
        ],
      },
      {
        title: 'Case 4: CPU Scheduling Gantt Chart + Avg WT & TAT',
        tag: 'OS Numerical',
        scenario: 'Processes P1–P4 arrive at t=0 (or staggered arrival) with given burst times; compute Gantt chart, CT, TAT = CT - AT, WT = TAT - BT.',
        keyAnswerPoints: [
          'Draw box Gantt chart first, then fill a 5-column table (Process | AT | BT | CT | TAT | WT) and explicitly show final averages.',
        ],
      },
      {
        title: 'Case 5: Banking / E-Gov Security Incident Defense',
        tag: 'Cyber Security',
        scenario: 'An e-governance portal faces credential stuffing, SQL injection on login, and database leak risk. Propose a layered defense.',
        keyAnswerPoints: [
          'Parameterized queries / Prepared Statements (blocks SQLi) + WAF + Rate Limiting (HTTP 429).',
          'Salted adaptive hashing (bcrypt/Argon2) + MFA/2FA + TLS 1.3 + Principle of Least Privilege + SIEM logging.',
        ],
      },
    ],
    skipList: [
      {
        topic: 'Compiler Construction Internals (LALR/SLR parsing tables, Shift-Reduce automata)',
        reason: 'Extremely time-consuming and almost never asked in BHTPA Grade-9 AP written exams.',
      },
      {
        topic: 'Deep Analog Electronics & Circuit Derivations (BJT biasing, Op-Amp Bode plots, Laplace)',
        reason: 'Only know 1-line basics (Transistor = switch/amplifier, Rectifier = AC→DC, Zener = voltage regulator).',
      },
      {
        topic: 'Heavy Competitive Programming DP / Segment Trees / Max-Flow Proofs',
        reason: 'BUET AP written tests ask 10–15 line fundamental code (Binary Search, Palindrome, Linked List, Stack), not ICPC hard DP.',
      },
      {
        topic: 'Microprocessor 8085/8086 Pin Diagrams & Assembly Programs',
        reason: 'Low ROI for Assistant Programmer (unlike Maintenance Engineer); know basic CPU registers & pipelining only.',
      },
      {
        topic: '1,000-Question Endless MCQ Grinding Without Writing on Paper',
        reason: 'This is a FULL WRITTEN exam—hand-writing 15 crisp answers beats clicking 500 MCQs.',
      },
    ],
    warmupLinks: [
      { label: 'S-Tier Master Set (100 Qs)', datasetId: 'bb_ad_ict_s_tier_master_100', mode: 'reading' },
      { label: 'Gap-Filler: Security, SQL, Linux & 2026 Tech', datasetId: 'bb_ad_ict_practice_gap_filler_50', mode: 'reading' },
      { label: 'Dec 11 BB AD (ICT) Real Paper (92 Qs)', datasetId: 'bb_ad_ict_11_12_2026', mode: 'reading' },
      { label: 'Numerical & Tracing Drill (50 Qs)', datasetId: 'bb_ad_ict_practice_numerical_tracing_50', mode: 'quiz' },
    ],
  },
  {
    key: 'bangla',
    title: 'Bangla Written',
    marks: 45,
    targetMarks: 30,
    sharePct: '26.5%',
    dailyTime: '2 – 2.5 hrs / day',
    accent: 'amber',
    overview:
      'Bangla (45 marks) is the single biggest differentiator among CSE graduates. You do NOT need flowery literary Bangla—you need clean spelling, structured headings, real Bangladesh statistics in essays, idiomatic English-to-Bangla translation, and mistake-free short grammar.',
    mustRead: [
      {
        title: '1. প্রবন্ধ / ফোকাস রাইটিং (Focus Essay — 15–20 Marks)',
        priority: 'S-Tier',
        expectedQuestions: [
          'বাংলাদেশের তথ্যপ্রযুক্তি খাত, হাই-টেক পার্ক ও সফটওয়্যার রপ্তানি সম্ভাবনা',
          'কৃত্রিম বুদ্ধিমত্তা (AI): চতুর্থ শিল্পবিপ্লব, সম্ভাবনা ও ঝুঁকি',
          'সাইবার নিরাপত্তা ও ক্যাশলেস / ডিজিটাল অর্থনীতি',
          'জলবায়ু পরিবর্তন ও বাংলাদেশের পরিবেশগত ঝুঁকি মোকাবেলা',
          'সুশাসন, বৈষম্যহীন রাষ্ট্র বিনির্মাণ ও দুর্নীতি প্রতিরোধ / তারুণ্যের শক্তি',
        ],
        studyTip: 'Use 6–7 clear sub-headings (ভূমিকা → প্রেক্ষাপট → বর্তমান অবস্থা ও পরিসংখ্যান → চ্যালেঞ্জ → করণীয় → উপসংহার) + 1 relevant quote or data box.',
      },
      {
        title: '2. অনুবাদ — English to Bangla (10–15 Marks)',
        priority: 'S-Tier',
        expectedQuestions: [
          'Translate a 5–7 sentence newspaper/editorial passage on IT, economy, education, or governance into natural Bangla',
        ],
        studyTip: 'Translate meaning, not word-by-word English syntax. Put the Bangla verb cleanly at the end of each clause.',
      },
      {
        title: '3. ভাব-সম্প্রসারণ / সারমর্ম / দাপ্তরিক পত্র (10 Marks)',
        priority: 'A-Tier',
        expectedQuestions: [
          'Classic ভাব-সম্প্রসারণ (জ্ঞান-বিজ্ঞান, অধ্যবসায়, সততা, দেশপ্রেম, পরিশ্রম)',
          'দাপ্তরিক পত্র (Official Letter) or সংবাদপত্রে প্রকাশের জন্য পত্র (Letter to Editor)',
          'সারমর্ম / সারসংক্ষেপ (1/3rd length, no examples or quotes copied from passage)',
        ],
        studyTip: 'Always use the exact 3-part layout for ভাব-সম্প্রসারণ: মূলভাব (2 lines) → সম্প্রসারিত ভাব (2 paragraphs) → মন্তব্য (3 lines).',
      },
      {
        title: '4. বাংলা ব্যাকরণ — Short Written (5–10 Marks if included)',
        priority: 'A-Tier',
        expectedQuestions: [
          'বাক্য শুদ্ধি ও বানান শুদ্ধি (মুহুর্মুহু, শ্বশুর, পিপীলিকা, সান্ত্বনা, আকাঙ্ক্ষা, ন্যূনতম)',
          'সন্ধি বিচ্ছেদ, সমাস নির্ণয়, এক কথায় প্রকাশ, বাগধারা দিয়ে বাক্য গঠন, বিপরীত শব্দ',
        ],
        studyTip: 'Revise the top 50 high-frequency BCS/Bank written grammar items—guaranteed full marks in 5 minutes.',
      },
    ],
    cases: [
      {
        title: 'Case 1: BHTPA-Specific Bangla Essay Skeleton',
        tag: 'Top Probability Essay',
        scenario: 'রচনা: "তথ্যপ্রযুক্তি খাতের বিকাশে হাই-টেক পার্কের ভূমিকা ও সম্ভাবনা"',
        keyAnswerPoints: [
          'ভূমিকা: জ্ঞানভিত্তিক অর্থনীতি ও রপ্তানি বহুমুখীকরণে ICT খাতের গুরুত্ব।',
          'হাই-টেক পার্কের অবকাঠামো: ২০১০ সালের আইন, কালিয়াকৈর হাই-টেক সিটি, যশোর STP, টিয়ার-৪ ন্যাশনাল ডেটা সেন্টার, ওয়ান-স্টপ সার্ভিস (OSS)।',
          'চ্যালেঞ্জ: দক্ষ জনবল ঘাটতি, ব্রেন ড্রেইন, সাইবার ঝুঁকি, বিদ্যুৎ ও উচ্চগতির ইন্টারনেট ব্যয়।',
          'করণীয় ও উপসংহার: বিশ্ববিদ্যালয়-ইন্ডাস্ট্রি সংযোগ, স্টার্টআপ ফান্ডিং ও এআই দক্ষতা উন্নয়ন।',
        ],
      },
      {
        title: 'Case 2: Natural E→B Translation Technique',
        tag: 'Translation Drill',
        scenario: '"Rapid adoption of artificial intelligence is reshaping public service delivery while raising critical concerns over data privacy."',
        keyAnswerPoints: [
          'Natural Bangla: "কৃত্রিম বুদ্ধিমত্তার দ্রুত প্রয়োগ জনসেবা প্রদান ব্যবস্থাকে নতুন রূপ দিচ্ছে, তবে একই সাথে তথ্য-গোপনীয়তা নিয়ে গুরুত্বপূর্ণ উদ্বেগও তৈরি করছে।"',
          'Avoid literal clunky phrasing; keep technical loanwords natural (কৃত্রিম বুদ্ধিমত্তা, সাইবার নিরাপত্তা, অবকাঠামো).',
        ],
      },
    ],
    skipList: [
      {
        topic: 'Ancient & Medieval Bangla Literature History (চর্যাপদ, মঙ্গলকাব্য, পুঁথিসাহিত্য)',
        reason: 'That is BCS Preliminary MCQ territory—NOT asked in Grade-9 technical written papers.',
      },
      {
        topic: 'Memorizing 50 Long 8-Page Bangla Essays Word-for-Word',
        reason: 'Memorize 5 versatile data-rich outlines that adapt to 25+ exam prompts.',
      },
      {
        topic: 'Deep Linguistic Phonetics / ধ্বনিতত্ত্ব Research Rules',
        reason: 'Stick strictly to practical exam grammar: বানান শুদ্ধি, বাক্য শুদ্ধি, সন্ধি, সমাস, বাগধারা, এক কথায় প্রকাশ.',
      },
    ],
    warmupLinks: [],
  },
  {
    key: 'english',
    title: 'English Written',
    marks: 45,
    targetMarks: 32,
    sharePct: '26.5%',
    dailyTime: '2 – 2.5 hrs / day',
    accent: 'blue',
    overview:
      'English (45 marks) is your highest-efficiency scoring opportunity among the non-CSE sections. Clean, concise, active-voice English with structured paragraphs, zero subject-verb errors, and accurate Bangla-to-English translation routinely scores 32–36/45.',
    mustRead: [
      {
        title: '1. Focus Writing / Essay (15–20 Marks)',
        priority: 'S-Tier',
        expectedQuestions: [
          'Role of Hi-Tech Parks & IT/ITES Exports in Diversifying Bangladesh’s Economy',
          'Artificial Intelligence & Automation: Opportunities and Workforce Challenges',
          'Cybersecurity Resilience in E-Governance and Banking Infrastructure',
          'Youth Entrepreneurship, Startups, and Reversing Brain Drain in Bangladesh',
          'Tackling Inflation and Strengthening Macroeconomic Resilience',
        ],
        studyTip: 'Follow a tight 5-part formula: Hook + Thesis → Current Landscape (2 stats) → Key Benefits/Drivers → 3 Bottlenecks → Actionable Way Forward.',
      },
      {
        title: '2. Translation — Bangla to English (10–15 Marks)',
        priority: 'S-Tier',
        expectedQuestions: [
          'Translate a 5–7 sentence Bangla passage (national development, ICT, economy, social issue) into clear formal English',
        ],
        studyTip: 'Identify the main subject & tense FIRST. Break long Bangla sentences into two crisp English sentences rather than creating run-on comma splices.',
      },
      {
        title: '3. Reading Comprehension / Precis / Formal Application (10–15 Marks)',
        priority: 'A-Tier',
        expectedQuestions: [
          'Unseen passage with 4–5 analytical questions (paraphrase in your own words — never copy-paste lines!)',
          'Precis writing (strictly 1/3rd of original word count + clear 4–6 word Title + single paragraph)',
          'Formal Application / Report / Business Letter (clean block layout, crisp Subject line)',
        ],
        studyTip: 'For Precis, count approximate words of the original passage and note "(Words: ~XX)" cleanly at the bottom.',
      },
      {
        title: '4. Practical Grammar & Sentence Making (5–10 Marks if included)',
        priority: 'A-Tier',
        expectedQuestions: [
          'Sentence error correction (subject-verb agreement, dangling modifiers, conditionals, parallelism)',
          'Appropriate prepositions (accused of, prefer to, abide by, comply with, consist of, immune to)',
          'Idioms & Phrases (make meaningful sentences), Voice & Narration transformations',
        ],
        studyTip: 'Write context-rich sentences for idioms so the meaning is obvious without needing a separate definition.',
      },
    ],
    cases: [
      {
        title: 'Case 1: High-Scoring English Focus Essay Framework (250–350 Words)',
        tag: 'Essay Blueprint',
        scenario: 'Topic: "Hi-Tech Parks and IT Exports: Catalyzing Bangladesh’s Next Growth Engine"',
        keyAnswerPoints: [
          'Intro: Beyond RMG export concentration (~80%+), Bangladesh needs high-value knowledge exports led by IT/ITES.',
          'Drivers: BHTPA Act 2010, Kaliakoir Hi-Tech City, Jashore STP, Tier-IV National Data Center, One-Stop Service (OSS), tax holidays, 650k+ freelancers.',
          'Challenges: Skill mismatch between university curricula and AI/cloud demand, payment gateway friction, startup funding gap, cybersecurity readiness.',
          'Way Forward: Industry-academia labs, AI & cybersecurity centers of excellence, global branding, streamlined repatriation of export earnings.',
        ],
      },
      {
        title: 'Case 2: Precis Golden Checklist',
        tag: 'Precis Rules',
        scenario: 'Summarize a 180-word passage on digital governance into a ~60-word precis.',
        keyAnswerPoints: [
          'Always include a concise Title (e.g., "Digital Governance and Public Accountability").',
          'Use third person, past/present neutral tone, NO quotes, NO examples/anecdotes, NO personal opinion outside the text.',
        ],
      },
    ],
    skipList: [
      {
        topic: 'English Literature History (Shakespeare plays, Romantic poets, Victorian novels)',
        reason: 'BCS Preliminary syllabus—irrelevant for BHTPA Assistant Programmer written tests.',
      },
      {
        topic: 'Memorizing 3,000 Obscure GRE Vocabulary Words',
        reason: 'Clarity and grammatical precision score far higher in written English than forced obscure words.',
      },
      {
        topic: 'Exhaustive Clause-Tree Syntax Theory',
        reason: 'Focus strictly on practical writing accuracy: tense consistency, prepositions, subject-verb agreement, and concise paraphrasing.',
      },
    ],
    warmupLinks: [],
  },
  {
    key: 'gk',
    title: 'General Knowledge & BHTPA / ICT Affairs',
    marks: 30,
    targetMarks: 22,
    sharePct: '17.6%',
    dailyTime: '1 hr / day',
    accent: 'purple',
    overview:
      'GK (30 marks) is usually 15–30 short written questions (1–2 marks each) or 6 concise short notes. Because this is a BHTPA exam under the ICT Division, knowing BHTPA’s own projects, parks, laws, and agencies is practically guaranteed free marks (5–8 marks right off the top!).',
    mustRead: [
      {
        title: '1. BHTPA & Bangladesh ICT Division Specifics (Guaranteed High-Yield!)',
        priority: 'S-Tier',
        expectedQuestions: [
          'When and under which Act was BHTPA established? (Bangladesh Hi-Tech Park Authority Act, 2010; under ICT Division)',
          'Name major Hi-Tech Parks / Software Technology Parks (Kaliakoir Gazipur 355 acres, Jashore STP, Janata Tower STP Dhaka, Rajshahi, Sylhet Electronic City)',
          'National Tier-IV Data Center (Kaliakoir), One-Stop Service (OSS) for investors, Startup Bangladesh Ltd., IT/ITES tax incentives',
          'Key agencies: BCC (Bangladesh Computer Council), DoICT, BGD e-GOV CIRT, BASIS, BACCO, BTRC, Bangladesh Cyber Security framework',
        ],
        studyTip: 'Also remember BHTPA facts for your Viva Voce—the board almost always asks about BHTPA’s mission and parks!',
      },
      {
        title: '2. Bangladesh Affairs: History, Constitution & Economy',
        priority: 'S-Tier',
        expectedQuestions: [
          '1952 Language Movement, 1966 Six Points, 1971 Liberation War (11 Sectors, 7 Bir Shreshtha, Mujibnagar Govt)',
          'Constitution key articles: 7, 27, 28, 32, 39, 43, 70, 118 (Election Commission), 137 (PSC)',
          'July 2024 Mass Uprising & key national reforms; Mega infrastructure (Padma Bridge 6.15 km, Dhaka Metro Rail, Matarbari Deep Sea Port, Rooppur NPP)',
          'Economy indicators: Main revenue source (VAT), GDP sectors, RMG & Remittance, CPI inflation, Bangladesh Bank & BSEC roles',
        ],
        studyTip: 'Answer 2-mark GK questions in 1–2 crisp bullet lines with exact year, location, or figure.',
      },
      {
        title: '3. International Affairs & 2025–2026 Current Events',
        priority: 'A-Tier',
        expectedQuestions: [
          'UN main organs & headquarters (UN NY, ICJ The Hague, WHO/WTO/ITU Geneva, UNESCO Paris, World Bank/IMF Washington D.C.)',
          'Regional blocs: SAARC, BIMSTEC (HQ Dhaka!), ASEAN, BRICS, EU, OIC, NATO',
          '2025–2026 Current Affairs: Nobel Prizes, major global AI & space milestones, COP climate summits, global economic shifts',
        ],
        studyTip: 'Revise Dec 11 BB AD (ICT) GK questions too—notice how recent 2026 exams ask ICT-flavored GK (BGD e-GOV CIRT, NFC, Qwen, One Citizen One ID / Estonia)!',
      },
    ],
    cases: [
      {
        title: 'Case 1: Short Note — "Bangladesh Hi-Tech Park Authority (BHTPA)" (5 Marks)',
        tag: 'Must-Memorize Note',
        scenario: 'Write a short note on BHTPA and its role in Bangladesh’s IT industry.',
        keyAnswerPoints: [
          'Statutory body established under the Bangladesh Hi-Tech Park Authority Act, 2010 (ICT Division).',
          'Mandate: Build, manage, and operate Hi-Tech Parks, Software Technology Parks (STPs), and IT Training & Incubation Centers nationwide.',
          'Flagship hubs: Kaliakoir Hi-Tech City (Gazipur, housing the National Tier-IV Data Center), Jashore STP, Janata Tower STP, Rajshahi & Sylhet parks.',
          'Investor facilitation: One-Stop Service (OSS), tax exemptions, duty-free capital machinery import, and startup ecosystem support.',
        ],
      },
      {
        title: 'Case 2: ICT-Flavored GK Quick Facts (2-Mark Bullets)',
        tag: '2026 Trend',
        scenario: 'High-frequency 1–2 line GK prompts seen in 2025–2026 IT recruitment exams.',
        keyAnswerPoints: [
          'BGD e-GOV CIRT → Maintained by Bangladesh Computer Council (BCC) under ICT Division.',
          'BIMSTEC Secretariat → Dhaka, Bangladesh (7 member states).',
          'ITU (International Telecommunication Union) HQ → Geneva, Switzerland.',
          'World’s top digital governance partner for BD "One Citizen, One ID" → Estonia (X-Road model).',
        ],
      },
    ],
    skipList: [
      {
        topic: 'Ancient World History & Obscure Dynasties (Mesopotamia, Roman Emperors, Medieval Europe)',
        reason: 'Virtually zero chance in a 30-mark BHTPA technical exam.',
      },
      {
        topic: 'Memorizing 500-Page BCS GK Digest Cover-to-Cover in 10 Days',
        reason: 'Stick to the high-yield core: BHTPA/ICT Division + Bangladesh 1952–2026 + Economy + UN/Blocs + 2025–26 Current Affairs.',
      },
      {
        topic: 'Trivia-Only Sports Records Older Than 2 Years',
        reason: 'Only scan major 2025–2026 headlines.',
      },
    ],
    warmupLinks: [
      { label: 'Dec 11 BB AD (ICT) GK & ICT Affairs', datasetId: 'bb_ad_ict_11_12_2026', mode: 'reading' },
    ],
  },
];

export const TEN_DAY_PLAN: DayPlan[] = [
  {
    day: 1,
    dateLabel: 'Day 1 • Dec 23 (Wed)',
    theme: 'Cyber Security, Cryptography & BHTPA Core Foundation',
    totalHours: '9 hrs',
    milestone: 'Master 3/7 of the 2019 BUET syllabus + BHTPA flagship essay & GK facts.',
    tasks: [
      {
        id: 'd1_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (3.5h)',
        duration: '3.5 hrs',
        task: 'Write on paper: 10 Cyber Attacks + defenses, 2FA real banking/IT examples, Symmetric vs. Asymmetric table, Digital Signature diagram, SQLi/XSS/CSRF, Firewall vs IDS vs IPS, Zero Trust.',
        deliverable: '3 pages of clean BUET-ready Security/Crypto notes & tables',
      },
      {
        id: 'd1_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Draft full outline & key stats for Essay #1 ("বাংলাদেশের তথ্যপ্রযুক্তি খাত ও হাই-টেক পার্ক") + write 1 English-to-Bangla translation passage by hand.',
        deliverable: 'Essay #1 skeleton + 1 E→B translation',
      },
      {
        id: 'd1_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write a 300-word Focus Essay #1 ("Role of Hi-Tech Parks & IT Exports in Bangladesh") + translate 1 Bangla editorial passage into English.',
        deliverable: 'Timed Essay #1 + 1 B→E translation',
      },
      {
        id: 'd1_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Memorize BHTPA Act 2010, major Hi-Tech Parks (Kaliakoir, Jashore, Janata Tower, Sylhet, Rajshahi), Tier-IV Data Center, OSS, BCC, DoICT, BGD e-GOV CIRT, Startup Bangladesh.',
        deliverable: '1-page BHTPA & ICT Division bullet sheet',
      },
    ],
  },
  {
    day: 2,
    dateLabel: 'Day 2 • Dec 24 (Thu)',
    theme: 'AI, Machine Learning, Blockchain & First-Order Logic (4/7 of 2019!)',
    totalHours: '9 hrs',
    milestone: 'Close the remaining 4/7 of the 2019 BUET topics + modern 2026 LLM/RAG concepts.',
    tasks: [
      {
        id: 'd2_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (3.5h)',
        duration: '3.5 hrs',
        task: 'Hand-write: Supervised vs Unsupervised vs RL table (verify KNN=Supervised, K-Means=Unsupervised!), A* search f(n)=g(n)+h(n) graph trace, FOL predicates & quantifiers, Blockchain hash-chain diagram, Transformer/RAG/Hallucination/Overfitting/F1.',
        deliverable: 'A* worked trace + Blockchain diagram + ML tables',
      },
      {
        id: 'd2_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Draft Essay #2 ("কৃত্রিম বুদ্ধিমত্তা: সম্ভাবনা ও চ্যালেঞ্জ") + practice 25 high-frequency সন্ধি বিচ্ছেদ ও সমাস on paper.',
        deliverable: 'Essay #2 outline + 25 grammar items',
      },
      {
        id: 'd2_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write Focus Essay #2 ("Artificial Intelligence & Automation: Opportunities & Risks") + solve 1 unseen Reading Comprehension in paraphrased sentences.',
        deliverable: 'Essay #2 + 1 Comprehension',
      },
      {
        id: 'd2_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Revise 1952 Language Movement, 1971 Liberation War (Sectors, Bir Shreshtha, Mujibnagar) & top 12 Bangladesh Constitution Articles.',
        deliverable: 'History & Constitution quick sheet',
      },
    ],
  },
  {
    day: 3,
    dateLabel: 'Day 3 • Dec 25 (Fri)',
    theme: 'DBMS, Hand-Written SQL Queries & Step-by-Step Normalization',
    totalHours: '9.5 hrs',
    milestone: 'Be able to write any BUET SQL query and normalize 1NF→BCNF without hesitation.',
    tasks: [
      {
        id: 'd3_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (4h)',
        duration: '4 hrs',
        task: 'Write all 10 Cheat Sheet SQL queries by hand (2nd highest salary, GROUP BY/HAVING, LEFT JOIN NULL, self-join, subquery), normalize 2 unnormalized tables 1NF→2NF→3NF→BCNF, draw 1 ER→Relational mapping, review ACID, DELETE/TRUNCATE/DROP, Isolation Levels, B+ Tree.',
        deliverable: '10 written SQL queries + 2 normalization walkthroughs',
      },
      {
        id: 'd3_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Write 3 standard ভাব-সম্প্রসারণ using the 3-paragraph layout (মূলভাব → সম্প্রসারিত ভাব → মন্তব্য) + 1 E→B translation.',
        deliverable: '3 ভাব-সম্প্রসারণ + 1 E→B translation',
      },
      {
        id: 'd3_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Practice Formal Official Letter & Report Writing formats + translate 1 Bangla economic/ICT passage into crisp English.',
        deliverable: '2 formal letters/reports + 1 B→E translation',
      },
      {
        id: 'd3_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Review Bangladesh Economy 2025–26: Budget/VAT revenue, GDP sectors, Inflation (CPI), Remittance, Mega Projects (Padma Bridge, Metro Rail, Matarbari, Rooppur).',
        deliverable: 'Bangladesh Economy fact list',
      },
    ],
  },
  {
    day: 4,
    dateLabel: 'Day 4 • Dec 26 (Sat)',
    theme: 'Short C/C++ Written Coding, OOP Pillars, SOLID & Design Patterns',
    totalHours: '9.5 hrs',
    milestone: 'Write bug-free 10–15 line C/C++ code and OOP tables cleanly on blank paper.',
    tasks: [
      {
        id: 'd4_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (4h)',
        duration: '4 hrs',
        task: 'Hand-write 10 C/C++ functions (Prime, Palindrome, Fibonacci, Binary Search, Reverse Linked List, Stack push/pop, Pointer arithmetic), write OOP 4-pillar code, Overloading vs Overriding table, Abstract vs Interface, SOLID (SRP/OCP/LSP), Observer & Singleton patterns.',
        deliverable: '10 hand-written code snippets + OOP/SOLID tables',
      },
      {
        id: 'd4_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Draft Essay #3 ("সাইবার নিরাপত্তা ও ডিজিটাল অর্থনীতি") + practice 30 বাক্য শুদ্ধি ও বানান শুদ্ধি items.',
        deliverable: 'Essay #3 outline + 30 spelling/sentence fixes',
      },
      {
        id: 'd4_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write Focus Essay #3 ("Cybersecurity Challenges in E-Governance & Banking") + solve 25 Grammar Correction & Preposition drills.',
        deliverable: 'Essay #3 + 25 grammar fixes',
      },
      {
        id: 'd4_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Review UN Organs & Headquarters (NY, Geneva, The Hague, Paris, Washington D.C.) + Regional Blocs (BIMSTEC Dhaka, SAARC, ASEAN, BRICS, EU, OIC).',
        deliverable: 'International HQ & blocs table',
      },
    ],
  },
  {
    day: 5,
    dateLabel: 'Day 5 • Dec 27 (Sun)',
    theme: 'Computer Networks, IPv4 CIDR Subnetting & Protocol Diagrams',
    totalHours: '9 hrs',
    milestone: 'Solve any IPv4 subnetting question in <3 mins and sketch TCP/DNS/OSI cleanly.',
    tasks: [
      {
        id: 'd5_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (3.5h)',
        duration: '3.5 hrs',
        task: 'Solve 4 IPv4 CIDR/VLSM subnetting tables by hand (/24→/26, /27, /28, /29), draw TCP 3-Way Handshake & OSI vs TCP/IP table, compare TCP vs UDP, RIP vs OSPF vs BGP, IPv4 ARP vs IPv6 NDP, HTTP vs HTTPS (TLS), REST methods & status codes (201, 401, 403, 429, 502, 503).',
        deliverable: '4 solved subnetting tables + protocol diagrams',
      },
      {
        id: 'd5_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Practice 2 সারমর্ম / সারসংক্ষেপ passages (strictly concise) + 1 E→B translation passage.',
        deliverable: '2 সারমর্ম + 1 E→B translation',
      },
      {
        id: 'd5_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write 2 Precis passages (strictly 1/3rd length + Title) + 1 B→E translation passage.',
        deliverable: '2 timed Precis + 1 B→E translation',
      },
      {
        id: 'd5_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Review 2025–2026 Current Affairs: Nobel Prizes, global AI/tech milestones, COP climate summits, Bangladesh July 2024 reforms & digital governance initiatives.',
        deliverable: '2025–2026 Current Affairs shortlist',
      },
    ],
  },
  {
    day: 6,
    dateLabel: 'Day 6 • Dec 28 (Mon)',
    theme: 'Operating Systems, Linux Admin, Containerization & Disaster Recovery',
    totalHours: '9 hrs',
    milestone: 'Nail CPU scheduling Gantt charts, Deadlock, Docker/K8s, RAID 0–10 & DR sites.',
    tasks: [
      {
        id: 'd6_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (3.5h)',
        duration: '3.5 hrs',
        task: 'Draw Gantt charts & compute Avg WT/TAT for FCFS, SJF, RR, Priority; write Deadlock 4 Coffman conditions + Banker’s Algorithm + Aging; Process vs Thread, Paging vs Segmentation, Linux chmod/umask/cron/inode; Docker vs VM, Kubernetes, RAID 0/1/5/6/10, Incremental vs Differential backup, Hot/Warm/Cold Site, RTO vs RPO.',
        deliverable: '4 Gantt calculations + OS/Cloud/DR tables',
      },
      {
        id: 'd6_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Draft Essay #4 ("জলবায়ু পরিবর্তন ও বাংলাদেশের পরিবেশ সংকট") + review 30 এক কথায় প্রকাশ ও বাগধারা (with sentence examples).',
        deliverable: 'Essay #4 outline + 30 idioms/one-word items',
      },
      {
        id: 'd6_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write Focus Essay #4 ("Youth Entrepreneurship, Startups & Reversing Brain Drain") + make sentences with 20 high-frequency English idioms/phrases.',
        deliverable: 'Essay #4 + 20 idiom sentences',
      },
      {
        id: 'd6_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Review General Science, Bangladesh Geography (rivers, GI products, districts), and Bangladesh ICT / Cyber Security policies & e-Gov systems.',
        deliverable: 'Science, Geography & ICT policy notes',
      },
    ],
  },
  {
    day: 7,
    dateLabel: 'Day 7 • Dec 29 (Tue)',
    theme: 'DSA Dry-Runs, Software Engineering & Complete GK Consolidation',
    totalHours: '9 hrs',
    milestone: 'Finish 100% of the written syllabus across all 4 subjects before Mock Day.',
    tasks: [
      {
        id: 'd7_cse',
        subject: 'cse',
        subjectLabel: 'CSE Written (3.5h)',
        duration: '3.5 hrs',
        task: 'Trace BST insertion + In/Pre/Post-order traversals, Postfix evaluation, BFS vs DFS, Dijkstra vs Kruskal, Sorting complexity table; write SE tables: Waterfall vs Agile vs Spiral, Verification vs Validation, Black-box vs White-box, Stub vs Driver, DRE & Cyclomatic Complexity, Microservices vs Monolith.',
        deliverable: 'DSA dry-runs + SE comparison tables',
      },
      {
        id: 'd7_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla (2h)',
        duration: '2 hrs',
        task: 'Draft Essay #5 ("সুশাসন, বৈষম্যহীন রাষ্ট্র ও দুর্নীতি প্রতিরোধ") + practice 1 দাপ্তরিক পত্র (Official Letter) format cleanly.',
        deliverable: 'Essay #5 outline + 1 Official Letter',
      },
      {
        id: 'd7_english',
        subject: 'english',
        subjectLabel: 'English (2.5h)',
        duration: '2.5 hrs',
        task: 'Write Focus Essay #5 ("Inflation, Remittance & Economic Resilience of Bangladesh") + solve 1 full Reading Comprehension.',
        deliverable: 'Essay #5 + 1 Comprehension',
      },
      {
        id: 'd7_gk',
        subject: 'gk',
        subjectLabel: 'GK & BHTPA (1h)',
        duration: '1 hr',
        task: 'Consolidate all Day 1–6 GK notes into a clean 2-page ultra-condensed quick-revision sheet.',
        deliverable: 'Master 2-page GK & BHTPA revision sheet',
      },
    ],
  },
  {
    day: 8,
    dateLabel: 'Day 8 • Dec 30 (Wed)',
    theme: 'FULL 170-MARK TIMED WRITTEN MODEL TEST (Dress Rehearsal)',
    totalHours: '8 hrs',
    milestone: 'Complete the 170-mark Model Test tab on paper under strict exam timing and self-grade honestly.',
    tasks: [
      {
        id: 'd8_cse',
        subject: 'cse',
        subjectLabel: 'Mock Exam: CSE (50m)',
        duration: '50 mins + review',
        task: 'Switch to Tab 3 ("170-Mark Model Test"), print or display it, start the 3-hour timer, and write Section C (CSE 50 Marks) completely by hand without peeking.',
        deliverable: 'Hand-written CSE 50-mark script + self-score',
      },
      {
        id: 'd8_bangla',
        subject: 'bangla',
        subjectLabel: 'Mock Exam: Bangla (45m)',
        duration: '50 mins + review',
        task: 'Complete Section A (Bangla 45 Marks: Essay, E→B Translation, ভাব-সম্প্রসারণ, ব্যাকরণ) inside the same timed sitting.',
        deliverable: 'Hand-written Bangla 45-mark script + self-score',
      },
      {
        id: 'd8_english',
        subject: 'english',
        subjectLabel: 'Mock Exam: English (45m)',
        duration: '50 mins + review',
        task: 'Complete Section B (English 45 Marks: Focus Essay, B→E Translation, Precis/Comprehension, Grammar) inside the timed sitting.',
        deliverable: 'Hand-written English 45-mark script + self-score',
      },
      {
        id: 'd8_gk',
        subject: 'gk',
        subjectLabel: 'Mock Exam: GK (30m)',
        duration: '30 mins + audit',
        task: 'Complete Section D (GK & BHTPA 30 Marks), reveal all Model Answers, enter self-scores in Tab 3, and list your top 5 weakest areas for Day 9.',
        deliverable: 'Total X / 170 score vs. 124+ Top-8 target',
      },
    ],
  },
  {
    day: 9,
    dateLabel: 'Day 9 • Dec 31 (Thu)',
    theme: 'Weak-Spot Patch Day + Written Math Safety Net',
    totalHours: '8 hrs',
    milestone: 'Eliminate every error from Mock #1 and sharpen speed on translation & math.',
    tasks: [
      {
        id: 'd9_cse',
        subject: 'cse',
        subjectLabel: 'CSE Patch + Math (3.5h)',
        duration: '3.5 hrs',
        task: 'Re-write every CSE question you scored <75% on in Mock #1, plus solve 10 classic written math problems (Percentage, Interest, Profit/Loss, Pipes/Work, Age, Probability) in clean steps.',
        deliverable: 'Patched CSE answers + 10 written math solutions',
      },
      {
        id: 'd9_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla Polish (1.5h)',
        duration: '1.5 hrs',
        task: 'Do 2 fresh E→B translations under 12 minutes each and polish Bangla spelling & essay opening/closing lines.',
        deliverable: '2 timed E→B translations',
      },
      {
        id: 'd9_english',
        subject: 'english',
        subjectLabel: 'English Polish (2h)',
        duration: '2 hrs',
        task: 'Do 2 fresh B→E translations under 12 minutes each + review common grammar error traps & essay data points.',
        deliverable: '2 timed B→E translations',
      },
      {
        id: 'd9_gk',
        subject: 'gk',
        subjectLabel: 'GK Rapid Recall (1h)',
        duration: '1 hr',
        task: 'Cover-and-recall drill over your 2-page GK & BHTPA master sheet (especially park names, years, Acts, HQ, and 2025–26 facts).',
        deliverable: '90%+ recall accuracy on GK sheet',
      },
    ],
  },
  {
    day: 10,
    dateLabel: 'Day 10 • Jan 1 (Fri — Exam Eve)',
    theme: 'Light Consolidation, Cheat Sheet Skim & Peak Rest',
    totalHours: '5 hrs (Stop by 8 PM!)',
    milestone: 'Zero new topics—lock in confidence, print admit card, and sleep 8 hours before Jan 2.',
    tasks: [
      {
        id: 'd10_cse',
        subject: 'cse',
        subjectLabel: 'Cheat Sheet Skim (2h)',
        duration: '2 hrs',
        task: 'Skim Tab 2 ("CSE Written Cheat Sheet"): all 25 comparison tables, 10 SQL queries, CIDR block sizes, Gantt/A* steps, and Blockchain/2FA diagrams.',
        deliverable: 'Fresh visual memory of all CSE tables & formulas',
      },
      {
        id: 'd10_bangla',
        subject: 'bangla',
        subjectLabel: 'Bangla Skim (1h)',
        duration: '1 hr',
        task: 'Skim your 5 Bangla essay skeletons (headings + key data/quotes) and top spelling/grammar corrections.',
        deliverable: '5 essay frameworks locked in',
      },
      {
        id: 'd10_english',
        subject: 'english',
        subjectLabel: 'English Skim (1h)',
        duration: '1 hr',
        task: 'Skim your 5 English essay skeletons, Precis checklist, and Formal Letter layout.',
        deliverable: 'Ready for structured English writing',
      },
      {
        id: 'd10_gk',
        subject: 'gk',
        subjectLabel: 'GK & Logistics (1h)',
        duration: '1 hr',
        task: 'Final 30-min read of BHTPA & GK 2-page sheet. Pack Admit Card, NID, 3 smooth black ballpoint pens, ruler (for clean tables!), and non-programmable watch. Sleep early!',
        deliverable: 'Exam kit packed & rested for Jan 2!',
      },
    ],
  },
];
