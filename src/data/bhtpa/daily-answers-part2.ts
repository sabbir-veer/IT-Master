import { DailyAnswerEntry } from './daily-answers-part1';

export const DAILY_ANSWERS_PART2: Record<string, DailyAnswerEntry> = {
  // =========================================================================
  // DAY 6 — Dec 28: OS, Linux Admin, Containerization & Disaster Recovery
  // =========================================================================
  d6_cse: {
    summary: 'Complete written solutions for 4 CPU Scheduling Gantt charts (FCFS/SJF/RR/Priority), Deadlock & Banker’s, Linux chmod/umask/cron/inode, Docker/K8s, RAID 0–10 & DR sites.',
    sections: [
      {
        heading: '1. Four CPU Scheduling Gantt Charts (P1=6, P2=2, P3=8, P4=3, all AT=0)',
        body: `Formulas: TAT = CT - AT | WT = TAT - BT

• FCFS (Order P1→P2→P3→P4):
  Gantt: | P1(0–6) | P2(6–8) | P3(8–16) | P4(16–19) |
  WT: P1=0, P2=6, P3=8, P4=16 → Avg WT = 30/4 = 7.5 ms | Avg TAT = (6+8+16+19)/4 = 12.25 ms.
• Non-Preemptive SJF (Order P2=2→P4=3→P1=6→P3=8 — optimal min Avg WT!):
  Gantt: | P2(0–2) | P4(2–5) | P1(5–11) | P3(11–19) |
  WT: P2=0, P4=2, P1=5, P3=11 → Avg WT = 18/4 = 4.5 ms | Avg TAT = (2+5+11+19)/4 = 9.25 ms.
• Round Robin (Quantum q = 3 ms):
  Gantt: | P1(0–3) | P2(3–5) | P3(5–8) | P4(8–11) | P1(11–14) | P3(14–17) | P3(17–19) |
  CT: P1=14, P2=5, P3=19, P4=11 → Avg TAT = 49/4 = 12.25 ms | WT: P1=8, P2=3, P3=11, P4=8 → Avg WT = 30/4 = 7.5 ms.
• Priority Scheduling: Assigns CPU to highest priority; can cause Starvation of low-priority tasks → solved via Aging.`,
      },
      {
        heading: '2. Deadlock, Banker’s Algorithm, Memory & Linux Admin',
        body: `• Four Coffman Conditions (ALL 4 required for deadlock): (1) Mutual Exclusion, (2) Hold & Wait, (3) No Preemption, (4) Circular Wait.
• Handling: Prevention (break 1 condition), Avoidance (Banker’s Algorithm checks Safe State before granting), Detection & Recovery, Ignorance (Ostrich).
• Paging Math: 32-bit virtual address + 4 KB page (2^12) → Offset = 12 bits, VPN = 20 bits. TLB EAT = h(t+m) + (1-h)(t+2m). Thrashing = excessive page faults collapsing CPU utilization.
• fork() Rule: n consecutive fork() calls create 2^n total processes = (2^n - 1) new child processes. Zombie = finished, awaiting parent wait(); Orphan = running after parent died (adopted by PID 1).
• Linux Admin Quick Answers:
  - chmod octal (r=4, w=2, x=1): chmod 755 (rwxr-xr-x), chmod 741 (rwxr----x), chmod 644 (rw-r--r--).
  - umask 022: New file 666-022 = 644; new dir 777-022 = 755.
  - Files: /etc/hosts (static IP-host mapping), /etc/passwd (account metadata), /etc/shadow (root-only password hashes).
  - Commands: kill -9 PID (SIGKILL force stop), grep (search text), netstat/ss (sockets/ports), cron ("30 2 * * 0" = 2:30 AM every Sunday), inode (metadata + block pointers, NOT filename).`,
      },
      {
        heading: '3. RAID Levels (0/1/5/6/10), Containers & Disaster Recovery',
        body: `• RAID 0: Striping only (max speed, 0 fault tolerance).
• RAID 1: Mirroring (100% redundancy, 50% usable capacity, survives 1 disk).
• RAID 5: Block striping + single distributed parity (min 3 disks, survives 1 disk failure).
• RAID 6: Block striping + dual distributed parity (min 4 disks, survives 2 simultaneous disk failures).
• RAID 10 (1+0): Striped mirrors (min 4 disks, high performance + high fault tolerance).
• Docker vs. VM & Kubernetes: Containers share host OS kernel (fast, lightweight; Docker volumes provide persistent storage); Kubernetes (K8s) orchestrates container Pods across clusters.
• Backup & DR: Full vs. Incremental (smallest storage, changes since last backup of any type) vs. Differential (changes since last full). RPO = max acceptable data loss (time); RTO = max acceptable downtime. Hot Site (live failover) > Warm Site > Cold Site.`,
      },
    ],
  },
  d6_bangla: {
    summary: 'Essay #4 outline ("জলবায়ু পরিবর্তন") + 30 এক কথায় প্রকাশ ও বাগধারা with answers.',
    sections: [
      {
        heading: 'প্রবন্ধ #৪: জলবায়ু পরিবর্তন ও বাংলাদেশের পরিবেশ সংকট',
        body: `১. ভূমিকা: বৈশ্বিক কার্বন নিঃসরণে নগণ্য ভূমিকা থাকা সত্ত্বেও বাংলাদেশ বিশ্বের অন্যতম জলবায়ু-ঝুঁকিপূর্ণ দেশ।
২. প্রভাব: সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি, উপকূলীয় লবণাক্ততা, ঘনঘন ঘূর্ণিঝড়-বন্যা, নদীভাঙন, তাপপ্রবাহ ও কৃষি উৎপাদন হ্রাস।
৩. অভিযোজন ও করণীয়: সবুজ বনায়ন, নবায়নযোগ্য জ্বালানি, টেকসই বাঁধ নির্মাণ, আন্তর্জাতিক জলবায়ু তহবিল (Loss & Damage Fund) আদায়ে কূটনৈতিক উদ্যোগ ও গ্রিন আইটি (Energy-efficient Data Centers)।`,
      },
      {
        heading: '৩০টি গুরুত্বপূর্ণ এক কথায় প্রকাশ ও বাগধারা (উত্তরসহ)',
        body: `এক কথায় প্রকাশ (১৫টি):
১. যার ক্লান্তি নেই = অক্লান্ত            ২. যা দমন করা কষ্টকর = দুর্দমনীয়
৩. যা সহজে লাভ করা যায় না = দুর্লভ     ৪. একই মাতার উদরে জাত = সহোদর
৫. যে নারীর স্বামী ও পুত্র নেই = অবীরা    ৬. যা পূর্বে ছিল এখন নেই = ভূতপূর্ব
৭. যে বিষয়ে কোনো বিতর্ক নেই = অবিসংবাদিত  ৮. হনন করার ইচ্ছা = জিঘাংসা
৯. লাভ করার ইচ্ছা = লিপ্সা               ১০. জানার ইচ্ছা = জিজ্ঞাসা
১১. যা চিরস্থায়ী নয় = নশ্বর              ১২. উপকারীর অপকার করে যে = কৃতঘ্ন
১৩. উপকারীর উপকার স্বীকার করে যে = কৃতজ্ঞ  ১৪. যে সবকিছু জানে = সর্বজ্ঞ
১৫. যা বলা হয়নি = অনুক্ত

বাগধারা — অর্থসহ (১৫টি):
১৬. অর্ধচন্দ্র = গলাধাক্কা দিয়ে বের করা     ১৭. ডুমুরের ফুল = অদৃশ্য / বিরল বস্তু
১৮. শাঁখের করাত = উভয় সংকট             ১৯. অরণ্যে রোদন = নিষ্ফল আবেদন
২০. আমাবস্যার চাঁদ = দুর্লভ বস্তু           ২১. কূপমণ্ডূক = সীমাবদ্ধ জ্ঞানের মানুষ
২২. গোবর গণেশ = নির্বোধ                 ২৩. চাঁদের হাট = প্রিয়জনের সমাগম
২৪. তাসের ঘর = ক্ষণস্থায়ী                 ২৫. ধর্মের ষাঁড় = যথেচ্ছাচারী ব্যক্তি
২৬. ব্যাঙের আধুলি = সামান্য সম্পদ         ২৭. ভস্মে ঘি ঢালা = নিষ্ফল কাজ
২৮. মগের মুল্লুক = অরাজক দেশ             ২৯. রাঘব বোয়াল = সর্বগ্রাসী ক্ষমতাবান ব্যক্তি
৩০. হাড়ে বাতাস লাগা = স্বস্তি পাওয়া`,
      },
    ],
  },
  d6_english: {
    summary: 'Focus Essay #4 on Startups & Reversing Brain Drain + 20 Idioms with model sentences.',
    sections: [
      {
        heading: 'Focus Essay #4: Youth Entrepreneurship, Startups & Reversing Brain Drain',
        body: `Bangladesh enjoys a remarkable demographic dividend, with millions of tech-savvy youth entering the workforce each year. Yet traditional job markets alone cannot absorb all graduates, prompting thousands of top engineers to migrate abroad—a costly brain drain. Fostering youth entrepreneurship and a vibrant startup ecosystem offers a sustainable solution.

Initiatives such as Startup Bangladesh Limited, district IT Incubation Centers, and Hi-Tech Park workspaces have already helped local fintech, edtech, and logistics startups attract regional investment. When young engineers build globally scalable SaaS and AI products from Dhaka, Jashore, or Sylhet, they create high-value domestic jobs instead of exporting raw talent.

To reverse brain drain meaningfully, Bangladesh must simplify company registration and foreign-investment repatriation, strengthen intellectual property protection, offer merit-based R&D grants, and connect expatriate tech leaders as mentors and angel investors. Empowering youth innovators transforms job seekers into job creators.`,
      },
      {
        heading: '20 High-Frequency English Idioms & Phrases (With Sentences)',
        body: `1. A piece of cake (very easy): Solving binary conversions became a piece of cake after practice.
2. French leave (leave without permission): Taking French leave violates office discipline.
3. In the long run (ultimately): Writing clean documentation pays off in the long run.
4. Cutting edge (most advanced): The Kaliakoir lab deploys cutting-edge cloud infrastructure.
5. Break the ice (initiate conversation): The team lead cracked a joke to break the ice.
6. Burn the midnight oil (work late): Candidates burned the midnight oil before the written test.
7. Once in a blue moon (very rarely): Hardware failover occurs once in a blue moon in Tier-IV centers.
8. At the eleventh hour (at the last moment): The critical security patch arrived at the eleventh hour.
9. Call it a day (stop working): After completing four mock tests, she decided to call it a day.
10. Double-edged sword (both benefit & harm): Generative AI is a double-edged sword for cybersecurity.
11. Keep an eye on (monitor): SIEM tools keep an eye on anomalous login attempts.
12. Under the weather (slightly ill): He worked remotely because he felt under the weather.
13. Bottleneck (point of congestion): Unindexed database joins created a major performance bottleneck.
14. Silver lining (hopeful aspect): The incident’s silver lining was a complete upgrade of our DR plan.
15. Pull strings (use influence): Fair merit-based hiring leaves no room to pull strings.
16. Rule of thumb (practical guideline): As a rule of thumb, never store plaintext passwords.
17. State of the art (modern/top-tier): BHTPA aims to provide state-of-the-art workspaces.
18. Pros and cons (advantages & disadvantages): Weigh the pros and cons of microservices first.
19. Nip in the bud (stop early): Early input validation nips SQL injection in the bud.
20. By leaps and bounds (very rapidly): Mobile financial services grew by leaps and bounds.`,
      },
    ],
  },
  d6_gk: {
    summary: 'General Science, Bangladesh Geography (rivers, GI products) & ICT Laws quick sheet.',
    sections: [
      {
        heading: 'Science, Geography & ICT Policy Quick Facts',
        body: `• Bangladesh Geography:
  - Total Districts: 64 | Divisions: 8 | Border Countries: India (4,156 km) & Myanmar (271 km).
  - River separating BD & Myanmar: Naf River.
  - Longest river inside BD: Meghna / Padma-Jamuna system; Largest delta in the world: Bengal Delta.
  - Famous GI Products: Jamdani Saree, Hilsha Fish (Ilish), Khirsapat Mango (Chapainawabganj), Fazli Mango, Tangail Saree, Bogura Doi, Black Bengal Goat, Nakshi Kantha.
  - Previous Names: Barishal = Chandradwip, Bogura = Pundranagar, Cumilla = Tripura, Chattogram = Islamabad/Porto Grande, Dhaka = Jahangirnagar.
• Basic Science & ICT Law:
  - Semiconductor material for chips: Silicon | Amplifier & switch: Transistor | AC to DC: Rectifier.
  - Optical Fiber works on: Total Internal Reflection (Core surrounded by Cladding).
  - BHTPA Act: 2010 | ICT Act: 2006 (amended 2013) | Cyber Security legal framework (updated Cyber Protection Ordinance/Act).`,
      },
    ],
  },

  // =========================================================================
  // DAY 7 — Dec 29: DSA Dry-Runs, Software Engineering & Consolidated GK
  // =========================================================================
  d7_cse: {
    summary: 'Complete written answers for BST traversals, Postfix trace, BFS vs DFS, Dijkstra/Kruskal, Sorting table, SDLC models, Testing metrics (DRE, Cyclomatic), and Microservices.',
    sections: [
      {
        heading: '1. DSA Dry-Runs & Sorting Complexity Table',
        body: `• BST Insertion (Keys: 8, 3, 10, 1, 6, 14):
  Root = 8 | Left of 8 = 3 (Left = 1, Right = 6) | Right of 8 = 10 (Right = 14)
  - Inorder (L-Root-R, always sorted!): 1, 3, 6, 8, 10, 14
  - Preorder (Root-L-R): 8, 3, 1, 6, 10, 14
  - Postorder (L-R-Root): 1, 6, 3, 14, 10, 8
• Postfix Evaluation (Stack): 2 3 4 * + 5 - → push 2,3,4 → * pops 4,3 → push 12 → + pops 12,2 → push 14 → push 5 → - pops 5,14 → Result = 9.
• BFS vs. DFS:
  - BFS uses Queue; explores level-by-level; finds shortest path in unweighted graphs; O(V + E).
  - DFS uses Stack / Recursion; explores deep first; detects cycles in directed graphs via Back Edge; Topological Sort & SCC (Tarjan); O(V + E).
• Shortest Path & MST:
  - Dijkstra: Single-source shortest path, NON-NEGATIVE weights, O((V+E) log V) with Min-Heap.
  - Bellman-Ford: Handles negative weights & detects negative cycles, O(VE).
  - Kruskal (edge-sorting + Union-Find) & Prim (grow tree from vertex): Minimum Spanning Tree (MST).

Sorting Complexity Table:
  Algorithm      | Best       | Average    | Worst      | Extra Space | Stable?
  ---------------|------------|------------|------------|-------------|--------
  Merge Sort     | O(n log n) | O(n log n) | O(n log n) | O(n)        | Yes
  Quick Sort     | O(n log n) | O(n log n) | O(n²)      | O(log n)    | No
  Heap Sort      | O(n log n) | O(n log n) | O(n log n) | O(1)        | No
  Insertion Sort | O(n)       | O(n²)      | O(n²)      | O(1)        | Yes
  Bubble Sort    | O(n)*      | O(n²)      | O(n²)      | O(1)        | Yes`,
      },
      {
        heading: '2. Software Engineering, Testing Metrics & Architecture',
        body: `• SDLC Models:
  - Waterfall: Linear sequential; inflexible for changing requirements.
  - Agile / Scrum: Short fixed-length Sprints (1–4 weeks), iterative delivery, continuous customer feedback.
  - Spiral (Boehm): Explicitly risk-driven iterative model.
• Testing Essentials:
  - Verification ("building the product right" — reviews/specs) vs. Validation ("building the right product" — user needs).
  - Alpha (internal) vs. Beta (real end-users in production-like environment).
  - Integration Testing: Tests interfaces between modules. Top-down uses Stubs (simulate lower called modules); Bottom-up uses Drivers (simulate upper calling modules).
  - Defect Removal Efficiency: DRE = E / (E + D) × 100 (e.g., 24 before / (24 + 6) = 80%).
  - Cyclomatic Complexity: V(G) = E - N + 2P (Edges - Nodes + 2×Connected Components).
  - Modularity Goal: High Cohesion (strong focus inside module) + Low Coupling (minimal dependence between modules).
• Microservices vs. Monolith: Microservices decompose apps into small, independently deployable services, preferring Database-per-Service; CAP Theorem says during a Network Partition (P), choose Consistency (CP) or Availability (AP).`,
      },
    ],
  },
  d7_bangla: {
    summary: 'Essay #5 outline ("সুশাসন ও দুর্নীতি প্রতিরোধ") + Official Letter (দাপ্তরিক পত্র) model format.',
    sections: [
      {
        heading: 'প্রবন্ধ #৫: সুশাসন, বৈষম্যহীন রাষ্ট্র বিনির্মাণ ও দুর্নীতি প্রতিরোধ',
        body: `১. ভূমিকা: স্বচ্ছতা, জবাবদিহিতা ও আইনের শাসনই সুশাসনের মূল স্তম্ভ। দুর্নীতি অর্থনৈতিক প্রবৃদ্ধি ও সামাজিক ন্যায়বিচারের সবচেয়ে বড় অন্তরায়।
২. দুর্নীতি প্রতিরোধে তথ্যপ্রযুক্তির ভূমিকা: ই-জিপি (e-GP) টেন্ডারিং, অনলাইন কর ও ভ্যাট পরিশোধ, ডিজিটাল ভূমি ব্যবস্থাপনা ও BHTPA-র ওয়ান-স্টপ সার্ভিস (OSS) মধ্যস্বত্বভোগী ও ঘুষের সুযোগ কমিয়ে স্বচ্ছতা বাড়ায়।
৩. করণীয় ও উপসংহার: স্বাধীন বিচার বিভাগ ও দুদক শক্তিশালীকরণ, তথ্য অধিকার আইন কার্যকর করা এবং নৈতিক মূল্যবোধ জাগ্রত করলেই বৈষম্যহীন ও সমৃদ্ধ বাংলাদেশ গড়ে উঠবে।`,
      },
      {
        heading: 'দাপ্তরিক পত্র (Official Letter) আদর্শ কাঠামো',
        body: `গণপ্রজাতন্ত্রী বাংলাদেশ সরকার
বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ (তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ)
আইসিটি টাওয়ার, আগারগাঁও, ঢাকা-১২০৭।

স্মারক নং: ৫৬.০২.০০০০.০০১.১৮.০০১.২৬-১২৪                তারিখ: ২৯ ডিসেম্বর ২০২৬

প্রাপক: পরিচালক (কারিগরি), বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ, ঢাকা।
বিষয়: কালিয়াকৈর হাই-টেক সিটির ডেটা সেন্টারে সাইবার নিরাপত্তা অডিট পরিচালনা প্রসঙ্গে।

মহোদয়,
উপর্যুক্ত বিষয়ের পরিপ্রেক্ষিতে জানানো যাচ্ছে যে, অনলাইন সেবার নিরাপত্তা জোরদার করতে আগামী জানুয়ারি মাসে ত্রৈমাসিক সাইবার সিকিউরিটি অডিট পরিচালনা করা প্রয়োজন। এ লক্ষ্যে প্রয়োজনীয় অনুমোদন ও কারিগরি কমিটি গঠনের জন্য বিনীত অনুরোধ জানাচ্ছি।

আপনার একান্ত অনুগত,
(স্বাক্ষর)
সহকারী প্রোগ্রামার, বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ।`,
      },
    ],
  },
  d7_english: {
    summary: 'Focus Essay #5 on Inflation, Remittance & Economic Resilience + Comprehension checklist.',
    sections: [
      {
        heading: 'Focus Essay #5: Inflation, Remittance & Economic Resilience of Bangladesh',
        body: `Persistent inflation and external balance-of-payments pressures have tested developing economies worldwide, and Bangladesh is no exception. Rising food and energy prices erode household purchasing power, while stabilizing foreign-exchange reserves remains vital for financing essential imports and industrial raw materials.

Two pillars stand out in strengthening macroeconomic resilience: formal-channel remittances and diversified service exports. Remittances sent by millions of Bangladeshi expatriates provide direct foreign currency inflows and support rural consumption. Ensuring market-aligned exchange rates and fast, low-cost digital remittance channels (via NPSB, MFS, and formal banking rails) discourages informal hundi transfers.

Simultaneously, curbing inflation demands coordinated monetary discipline, breaking domestic supply-chain syndicates, expanding cold-storage agricultural logistics, and boosting revenue mobilization through automated digital taxation. By pairing prudent fiscal management with high-margin IT/ITES export growth, Bangladesh can achieve inclusive and inflation-resilient economic stability.`,
      },
      {
        heading: 'Comprehension Final Checklist',
        body: `• Answer every sub-question with its exact label (a, b, c...).
• Keep each answer 2–4 lines long—concise, paraphrased, zero lifted sentences.
• If asked for a Title, use 4–7 capitalized key nouns capturing the passage’s central theme.`,
      },
    ],
  },
  d7_gk: {
    summary: 'Master 2-Page Ultra-Condensed GK & BHTPA Quick-Revision Sheet.',
    sections: [
      {
        heading: 'Ultra-Condensed GK & BHTPA Revision Bullets',
        body: `1. BHTPA: Act 2010 | ICT Division | Flagship: Kaliakoir (Gazipur, Tier-IV National Data Center), Jashore STP, Janata Tower STP, Sylhet Electronic City, Rajshahi | OSS portal | Startup BD Ltd.
2. ICT Agencies: BCC (runs BGD e-GOV CIRT), DoICT, BASIS, BACCO, BTRC.
3. Payment Tech: RTGS (Real-Time Gross Settlement), BEFTN (Batch EFT), NPSB (National Payment Switch), BACPS/BACH (Cheque Clearing), Binimoy (IDTP), Bangla QR, NFC (contactless).
4. 1952–1971: 21 Feb 1952 | 6-Point 1966 | 7 Mar 1971 | 26 Mar 1971 | Mujibnagar 10/17 Apr 1971 | 16 Dec 1971 | 11 Sectors (Sector 10 Naval) | 7 Bir Shreshtha.
5. Constitution: Effective 16 Dec 1972 | Art 7 (Supremacy), 27 (Equality), 28 (Non-discrim.), 32 (Life/Liberty), 39 (Free Speech), 70 (Floor-crossing), 118 (EC), 137 (BPSC).
6. Economy & Projects: Top Tax = VAT | Inflation = CPI | Stock Regulator = BSEC | Padma Bridge = 6.15 km | Deep-Sea Port = Matarbari | Nuclear = Rooppur (2400 MW).
7. World HQ: UN (NY), ICJ (The Hague), WHO/WTO/ITU/ILO (Geneva), UNESCO (Paris), WB/IMF (Washington DC), BIMSTEC (Dhaka — 7 members), SAARC (Kathmandu — 8 members).`,
      },
    ],
  },

  // =========================================================================
  // DAY 8 — Dec 30: Full 170-Mark Timed Written Model Test Execution
  // =========================================================================
  d8_cse: {
    summary: 'Execution guide & answer key pointer for Section C (CSE 50 Marks) of the 170-Mark Model Test.',
    sections: [
      {
        heading: 'How to Execute Section C (CSE 50 Marks — 65 Mins Strict Cap)',
        body: `Open Tab 3 ("170-Mark Model Test") and solve Q9–Q16 completely on blank A4/foolscap paper WITHOUT looking at the model answers:
• Pace: ~7–8 minutes per question. Draw comparison tables with a ruler (Q9, Q13, Q16), write clean uppercase SQL (Q11), show 1NF→2NF→3NF explicitly (Q12), draw box Gantt chart (Q15), and include O(n)/O(1) complexity on your Palindrome code (Q14).
• After finishing all 4 sections, click "Model Answer" on Q9–Q16 inside Tab 3 to compare line-by-line and enter honest self-scores! Target: 40+ / 50.`,
      },
    ],
  },
  d8_bangla: {
    summary: 'Execution guide & timing target for Section A (Bangla 45 Marks) inside Tab 3.',
    sections: [
      {
        heading: 'How to Execute Section A (Bangla 45 Marks — 45 Mins Strict Cap)',
        body: `Open Tab 3 → Section A (Q1–Q4):
• Q1 Essay (15m): Spend max 18 minutes (~2.5 handwritten pages with 5–6 headings).
• Q2 E→B Translation (10m): Spend 10 minutes — read entire English paragraph once before writing Bangla.
• Q3 ভাব-সম্প্রসারণ (10m): Spend 10 minutes — strict 3-part layout (মূলভাব → সম্প্রসারিত ভাব → মন্তব্য).
• Q4 ব্যাকরণ (10m): Spend 7 minutes — clean, legible spelling!
• Self-grade against Tab 3’s full Bangla model answers. Target: 30+ / 45.`,
      },
    ],
  },
  d8_english: {
    summary: 'Execution guide & timing target for Section B (English 45 Marks) inside Tab 3.',
    sections: [
      {
        heading: 'How to Execute Section B (English 45 Marks — 45 Mins Strict Cap)',
        body: `Open Tab 3 → Section B (Q5–Q8):
• Q5 Focus Essay (15m): Spend 18 minutes (~300 words, 4–5 tight paragraphs).
• Q6 B→E Translation (10m): Spend 10 minutes — active voice, clean tense agreement.
• Q7 Precis (10m): Spend 10 minutes — MUST include a Title and stay around ~35 words (1/3rd length).
• Q8 Grammar & Idioms (10m): Spend 7 minutes — double-check verb agreement & prepositions.
• Self-grade honestly in Tab 3. Target: 32+ / 45.`,
      },
    ],
  },
  d8_gk: {
    summary: 'Execution guide & audit protocol for Section D (GK & BHTPA 30 Marks) inside Tab 3.',
    sections: [
      {
        heading: 'How to Execute Section D (GK 30 Marks — 25 Mins) & Post-Mock Audit',
        body: `Open Tab 3 → Section D (Q17–Q31, 15 × 2 marks):
• Write 1–2 crisp lines per question (<1.5 mins each). Never leave any question blank!
• Post-Mock Audit: Enter all 31 scores in Tab 3 to see your X / 170 total.
  - 124+ / 170 → Top-8 Competitive Zone!
  - 105–123 / 170 → Strong Viva Contender — use Day 9 to push your lowest section by +10 marks.
  - < 105 / 170 → Identify your 2 biggest time/mark leaks and fix them systematically on Day 9.`,
      },
    ],
  },

  // =========================================================================
  // DAY 9 — Dec 31: Weak-Spot Patch Day + 10 Written Math Solutions
  // =========================================================================
  d9_cse: {
    summary: '10 complete step-by-step Written Quantitative Math solutions (safety net in case 10–15 marks of Math appear in the 50-mark Technical block!).',
    sections: [
      {
        heading: '10 Classic Bank / Govt Written Math Problems (Full Step-by-Step Solutions)',
        body: `1. CI vs. SI Difference (2 yrs): Difference between CI and SI for 2 years at 8% p.a. is Tk. 192. Find Principal P.
   Solution: For 2 years, CI - SI = P × (r/100)^2 → 192 = P × (8/100)^2 = P × 64/10000 → P = 192 × 10000 / 64 = Tk. 30,000.

2. Marked Price + Discount Profit %: A trader marks goods 50% above CP and gives 20% discount. Find profit %.
   Solution: Let CP = 100 → MP = 150 → SP = 150 × 0.80 = 120 → Profit = (120 - 100)/100 × 100% = 20%.

3. Pipes & Cisterns: Pipe A fills a tank in 6 hours, Pipe B in 12 hours. Time together?
   Solution: Combined 1-hour work = 1/6 + 1/12 = 3/12 = 1/4 → Total time = 4 hours.

4. Time & Work (Men/Boys): 3 men or 5 boys finish a job in 40 days. How long for 6 men and 10 boys?
   Solution: 3 men = 5 boys → 6 men = 10 boys. Total = 10 + 10 = 20 boys. Days = (5 × 40) / 20 = 10 days.

5. Age Ratio: Present age of A is twice B. Three years ago, A was 3 times B. Find B’s present age.
   Solution: Let B = x, A = 2x. Three years ago: 2x - 3 = 3(x - 3) → 2x - 3 = 3x - 9 → x = 6 years.

6. Boats & Streams: Boat goes 72 km downstream in 4h and 48 km upstream in 6h. Speed in still water?
   Solution: Downstream D = 72/4 = 18 km/h; Upstream U = 48/6 = 8 km/h. Still water = (D + U)/2 = (18 + 8)/2 = 13 km/h.

7. Successive Percentage: Population grows +10%, falls -10%, grows +20% to reach 59,400. Initial population?
   Solution: P × 1.1 × 0.9 × 1.2 = 59,400 → 1.188P = 59,400 → P = 59,400 / 1.188 = 50,000.

8. 2-Set Venn Diagram: In a class of 50, 32 passed Bangla, 28 passed English, 6 failed both. Passed both?
   Solution: Passed at least one = 50 - 6 = 44. Passed both = 32 + 28 - 44 = 16 students.

9. Probability: Random integer from 1 to 50 is divisible by both 3 and 4. Probability?
   Solution: Multiples of LCM(3,4) = 12 in 1..50 are {12, 24, 36, 48} (4 numbers). P = 4/50 = 2/25.

10. Algebraic Identity: If x + 1/x = 3, find x^2 + 1/x^2 and x^3 + 1/x^3.
   Solution: x^2 + 1/x^2 = 3^2 - 2 = 7; x^3 + 1/x^3 = 3^3 - 3(3) = 18.`,
      },
    ],
  },
  d9_bangla: {
    summary: '2 fresh timed English-to-Bangla translations + high-impact essay opening/closing lines.',
    sections: [
      {
        heading: '২টি নতুন E→B অনুবাদ (উত্তরসহ)',
        body: `Translation 1:
"Cloud-native government applications reduce infrastructure duplication and allow citizens to access essential public services from anywhere."
অনুবাদ: "ক্লাউড-ভিত্তিক সরকারি অ্যাপ্লিকেশনসমূহ অবকাঠামোগত দ্বৈততা হ্রাস করে এবং নাগরিকদের যেকোনো স্থান থেকে প্রয়োজনীয় জনসেবা গ্রহণের সুযোগ তৈরি করে।"

Translation 2:
"Sustainable progress in technology depends not only on hardware investment but also on ethical leadership and continuous learning."
অনুবাদ: "প্রযুক্তিখাতে টেকসই অগ্রগতি কেবল হার্ডওয়্যারে বিনিয়োগের ওপর নয়, বরং নৈতিক নেতৃত্ব ও নিরবচ্ছিন্ন শেখার ওপরও নির্ভর করে।"`,
      },
    ],
  },
  d9_english: {
    summary: '2 fresh timed Bangla-to-English translations + essay polish tips.',
    sections: [
      {
        heading: '2 Fresh B→E Translations (Model Answers)',
        body: `Translation 1:
"যথাযথ পরিকল্পনার অভাবে অনেক সময় বৃহৎ উন্নয়ন প্রকল্পের ব্যয় ও সময়সীমা উভয়ই বেড়ে যায়। তাই প্রকল্প ব্যবস্থাপনায় স্বচ্ছতা ও জবাবদিহিতা নিশ্চিত করা আবশ্যক।"
Model English: "Due to the lack of proper planning, both the cost and timeline of large development projects often escalate. Therefore, ensuring transparency and accountability in project management is imperative."

Translation 2:
"সাইবার অপরাধ দমনে আন্তর্জাতিক সহযোগিতা ও আধুনিক ফরেনসিক ল্যাব স্থাপন আজ সময়ের দাবি।"
Model English: "Establishing modern forensic laboratories alongside international cooperation has become the demand of the hour to combat cybercrime."`,
      },
    ],
  },
  d9_gk: {
    summary: '15-question rapid-fire GK & BHTPA cover-and-recall drill.',
    sections: [
      {
        heading: 'Rapid Recall Q&A (Test Yourself Before Checking Answers!)',
        body: `1. BHTPA Act year? → 2010
2. National Tier-IV Data Center location? → Kaliakoir Hi-Tech City, Gazipur
3. First operational STP outside Dhaka? → Jashore Software Technology Park
4. BGD e-GOV CIRT parent agency? → Bangladesh Computer Council (BCC)
5. BHTPA investor portal? → One-Stop Service (OSS)
6. Country partnering on "One Citizen, One ID"? → Estonia
7. BIMSTEC Secretariat city & members? → Dhaka, 7 members
8. ITU Headquarters? → Geneva, Switzerland
9. ICJ Headquarters? → The Hague, Netherlands
10. Constitution Article for Equality before Law? → Article 27
11. Constitution Article for Freedom of Speech? → Article 39
12. Naval Commando Sector in 1971? → Sector 10
13. Largest tax revenue source of BD? → VAT
14. Padma Bridge length? → 6.15 km
15. BD’s first deep-sea port? → Matarbari, Cox’s Bazar`,
      },
    ],
  },

  // =========================================================================
  // DAY 10 — Jan 1 (Exam Eve): Light Consolidation & Exam-Hall Checklist
  // =========================================================================
  d10_cse: {
    summary: 'Ultra-short Exam-Eve CSE Formula & Trap Skim (zero heavy studying—pure recall!).',
    sections: [
      {
        heading: '10-Minute CSE Final Recall Anchor',
        body: `• 2019 Corrections: KNN = Supervised | K-Means = Unsupervised | FOL supports n-ary predicates Parent(x, y) + ∀, ∃.
• A* Search: f(n) = g(n) + h(n); admissible h(n) <= h*(n) → optimal.
• Digital Signature: Sign with SENDER Private Key; verify with SENDER Public Key → Non-repudiation + Integrity.
• SQL Order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.
• CIDR Blocks: /24=254, /25=126, /26=62, /27=30, /28=14, /29=6, /30=2.
• OS: TAT = CT - AT | WT = TAT - BT | 4 Deadlock conditions (ME, HW, NP, CW) | Aging solves Starvation | Stack is private per thread.
• RAID: 0 (speed), 1 (mirror), 5 (1-disk parity), 6 (2-disk parity), 10 (striped mirror).
• Linux: chmod r=4, w=2, x=1 | umask 022 → file 644, dir 755 | /etc/shadow = hashes.
• Availability = MTBF / (MTBF + MTTR) | DRE = E / (E + D) × 100 | Cyclomatic = E - N + 2P.`,
      },
    ],
  },
  d10_bangla: {
    summary: '5 Bangla Essay Opening Hooks & Key Words Skim.',
    sections: [
      {
        heading: '৫টি বাংলা প্রবন্ধের মূল সূচনা ও উপশিরোনাম স্মরণিকা',
        body: `• প্রবন্ধ কাঠামো: ভূমিকা → প্রেক্ষাপট/গুরুত্ব → বর্তমান অবস্থান (তথ্যসহ) → চ্যালেঞ্জ → করণীয় → উপসংহার।
• ৫টি প্রস্তুত বিষয়: (১) হাই-টেক পার্ক ও আইটি রপ্তানি, (২) কৃত্রিম বুদ্ধিমত্তা (AI), (৩) সাইবার নিরাপত্তা ও ক্যাশলেস অর্থনীতি, (৪) জলবায়ু পরিবর্তন, (৫) সুশাসন ও দুর্নীতি প্রতিরোধ।
• বানান সতর্কতা: পিপীলিকা, সান্ত্বনা, মুহুর্মুহু, আকাঙ্ক্ষা, ন্যূনতম, বুদ্ধিজীবী, সপরিবারে।`,
      },
    ],
  },
  d10_english: {
    summary: '5 English Essay Blueprints & Format Rules Skim.',
    sections: [
      {
        heading: 'English Final Skim Rules',
        body: `• Essay (15–20m): Crisp thesis + 3 structured body paragraphs with concrete BD/tech facts + Way Forward.
• Translation (10–15m): Short, clear active sentences; verify subject-verb agreement and tense!
• Precis (10m): ALWAYS write a Title + 1/3rd length + single paragraph + zero copied quotes.
• Top Prepositions: prefer TO, comply WITH, accused OF, vulnerable TO, abide BY, consist OF.`,
      },
    ],
  },
  d10_gk: {
    summary: 'Jan 2 Exam-Hall Execution & Logistics Checklist.',
    sections: [
      {
        heading: 'Jan 2 Exam-Hall Game Plan',
        body: `Pack Tonight (Before 8 PM):
  ✓ Printed Admit Card + Original NID
  ✓ 3 smooth-writing black ballpoint pens + pencil + 15cm ruler (for neat BUET tables & diagrams!)
  ✓ Non-programmable analog watch + clear water bottle

In the Exam Hall (Jan 2):
  1. Spend the first 2 minutes scanning total marks & time (170m vs. 100m) and write section cutoff times on the margin.
  2. Never spend >20 mins on a single essay—move on when your time cap hits!
  3. Answer CSE questions with Tables + Diagrams + Complexity lines for maximum BUET marks.
  4. Never leave ANY question blank—write definition + formula + 2 examples for partial marks.
  5. Sleep 8 full hours tonight. You are prepared—execute calmly!`,
      },
    ],
  },
};
