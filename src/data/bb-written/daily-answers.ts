export interface BbDailyAnswer {
  summary: string;
  body: string;
}

export const BB_DAILY_ANSWERS: Record<string, BbDailyAnswer> = {
  // DAY 1 (Dec 31)
  bb_d1_ict1: {
    summary: 'CBDC Written Master Anchor (Domain #15)',
    body: `• CBDC = sovereign digital fiat liability of the Central Bank.
• Retail (public P2P/merchant) vs. Wholesale (interbank/RTGS).
• Account-based (KYC identity accounts) vs. Token-based (cryptographic bearer; supports offline NFC).
• Two-Tier Model: Bangladesh Bank mints & runs Core Ledger → Commercial Banks/PSPs handle KYC, wallets & customer support (prevents bank disintermediation).
• CBDC vs Crypto vs MFS: Legal tender & 1:1 backed vs volatile decentralized vs private commercial liability.
• Risks: Deposit flight in crises, cyber single-point risk, privacy vs. AML/CFT. (Full table in Tab 2 → CBDC!)`,
  },
  bb_d1_ict2: {
    summary: 'Payment Systems & Fintech Quick Reference (Domains #11–#12)',
    body: `• BD-RTGS: Real-time gross irrevocable high-value interbank settlement.
• BACH = BACPS (MICR/image cheque clearing) + BEFTN (batch paperless credit/debit EFT).
• NPSB: Interoperable ATM, POS & instant IBFT switch across banks.
• Binimoy (IDTP): Interoperable Banks ↔ MFS ↔ PSP platform | Bangla QR: National EMVCo merchant QR.
• SWIFT ISO 20022: Rich XML cross-border messaging (8/11-char BIC).
• Traditional Online Banking (legacy CBS web wrapper) vs. Digital Banking (API-first, e-KYC, AI-driven). RegTech (bank compliance) vs. SupTech (central-bank supervision).`,
  },
  bb_d1_stats: {
    summary: 'Central Tendency & Dispersion Worked Formulas',
    body: `• Mean x̄ = Σx / n (grouped: Σfx / N) | Grouped Median = L + [((N/2) - CF)/f] × h.
• Variance σ² = Σ(x - x̄)² / n (sample s² divides by n-1) | SD = √Variance | CV = (SD/Mean)×100%.
• Worked Check (10,12,14,16,18): Mean=14, σ²=8, σ≈2.83, CV≈20.20%. (See Tab 3 → Stats #1 & #2!)`,
  },
  bb_d1_eng: {
    summary: '8-Min Focus Writing Blueprint + Translation Key',
    body: `• Keep Focus Essay strictly 160–190 words (3 paragraphs): (1) Definition & promise of Digital Taka, (2) Two-tier architecture + G2P/remittance use-cases, (3) Risks (deposit flight, cyber, privacy/AML) + sandbox way forward. (Full essay in Tab 3 → Essay #1; B→E drills in Tab 3 → Translation #1!)`,
  },

  // DAY 2 (Jan 1)
  bb_d2_ict1: {
    summary: 'Past-Paper SQL JOIN Outputs & Weighted CGPA',
    body: `• Customers(1,2,3,4,5) & Orders(cid: 10,3,6,5,8) → matching IDs are ONLY 3 (Belal) & 5 (Helal):
  INNER = 2 rows | LEFT = 5 rows (3 NULL orders) | RIGHT = 5 rows (3 NULL customers) | FULL = 8 rows.
• Weighted CGPA (SO IT Oct 23):
  INSERT INTO Grade(student_id, semester, cgpa)
  SELECT student_id, semester, SUM(credit_hours * grade_points) / SUM(credit_hours)
  FROM Result GROUP BY student_id, semester;`,
  },
  bb_d2_ict2: {
    summary: 'Subqueries & "Does Indexing Always Speed Up Apps?"',
    body: `• 2nd Highest Salary: SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);
• Does Indexing Always Help? NO! Speeds up SELECT/WHERE/JOIN via B+ Tree O(log n), BUT slows INSERT/UPDATE/DELETE (every write updates indexes), adds disk/RAM overhead, and hurts small/low-cardinality tables.
• DELETE (DML, WHERE, logged) vs TRUNCATE (DDL, all rows, keeps schema) vs DROP (DDL, deletes table).`,
  },
  bb_d2_math: {
    summary: 'Set Theory, Venn & Dice Probability Solutions',
    body: `• Officer IT Oct 24 Q2: Y = (X∩Y)∪(Y-X) = {1,2,5,6,9,10}; X = {1,3,5,8}.
• Venn: Passed both = 32 + 28 - (50 - 6) = 16.
• Two Dice Sum=7 (Officer IT Oct 24 Q5): 6 pairs {(1,6)..(6,1)} out of 36 → 6/36 = 1/6.`,
  },
  bb_d2_eng: {
    summary: 'B→E Banking Translation Tips',
    body: `• Key vocabulary: আর্থিক স্থিতিশীলতা = financial stability | আমানত = deposits | প্রবাসী আয় = remittances | স্বচ্ছতা = transparency.
• Practice Tab 3 → Translation #1 & #2 under 6 minutes each.`,
  },

  // DAY 3 (Jan 2)
  bb_d3_ict1: {
    summary: '1NF→BCNF Normalization & Concurrency Control',
    body: `• 1NF (atomic) → 2NF (no partial FD on composite PK) → 3NF (no transitive FD) → BCNF (every determinant X→Y is superkey) → 4NF (no MVD).
• Concurrency: ACID + 2PL (Growing & Shrinking phases) + Conflict Serializability ↔ Acyclic Precedence Graph + WAL (Undo/Redo).`,
  },
  bb_d3_ict2: {
    summary: 'Big Data 5 Vs, Hadoop vs. Spark & Data Warehouse vs. Data Lake',
    body: `• 5 Vs: Volume, Velocity, Variety, Veracity, Value.
• Spark (in-memory DAG, 10–100× faster, streaming with Kafka) vs. Hadoop MapReduce (disk-heavy HDFS batch).
• DB (OLTP live CRUD) vs. Data Warehouse (OLAP structured ETL) vs. Data Lake (raw structured+unstructured ELT) vs. Data Mining (pattern extraction).`,
  },
  bb_d3_stats: {
    summary: 'Bayes’ Theorem Fraud Detection Worked Answer',
    body: `• Formula: P(F|A) = [P(A|F)·P(F)] / [P(A|F)P(F) + P(A|F')P(F')].
• Bank Fraud Case (1% fraud, 95% TP, 5% FP): P(A) = 0.0095 + 0.0495 = 0.0590 → P(F|A) = 95/590 ≈ 16.1%. (Full steps in Tab 3 → Stats #3!)`,
  },
  bb_d3_eng: {
    summary: 'Focus Essay #2 (AI & Big Data in Banking)',
    body: `• Structure: Real-time Spark/Kafka fraud detection + SupTech systemic risk + SME credit scoring → Risks (bias, hallucination, privacy) → XAI + RAG + human-in-the-loop governance. (Tab 3 → Essay #4!)`,
  },

  // DAY 4 (Jan 3)
  bb_d4_ict1: {
    summary: 'Secure Programming 6 Code-Level Controls (Domain #7)',
    body: `• SQLi → Parameterized Queries (%s / ? placeholders).
• XSS → Output encoding (textContent, HTML escaping) + CSP + HttpOnly cookies.
• CSRF → Anti-CSRF token + SameSite=Strict/Lax.
• Buffer Overflow → fgets/strncpy/snprintf + ASLR/NX.
• Passwords → Unique salt + Argon2id / bcrypt.
• AuthZ → Server-side RBAC check on every endpoint (never trust client role flags!).`,
  },
  bb_d4_ict2: {
    summary: 'Digital Signature Diagram & 0-Bit Loss Banking Architecture',
    body: `• Digital Signature: Hash M (SHA-256) → Encrypt with SENDER Private Key → Verify with SENDER Public Key (Integrity + Authenticity + Non-repudiation).
• Microfinance/Bank Threats (SO IT May 24): Malware, Ransomware, DDoS, Phishing, CATO, ATM Cash-Out.
• 0-Bit Data Loss (SO IT Oct 23): Synchronous Primary–DR replication (RPO=0) + WAL/PITR + Tier IV + AES-256 TDE + HSM + TLS 1.3 + DLP + Tokenization + immutable 3-2-1 backups.`,
  },
  bb_d4_math: {
    summary: 'Interest & Profit/Loss Written Solutions',
    body: `• 2-yr CI-SI = P(r/100)² → 192 = P(64/10000) → P = Tk. 30,000.
• Markup +40%, Discount -15% → 100→140→119 → 19% profit.
• Successive +10%, -10%, +20% → 1.188P = 59,400 → P = 50,000. (Full steps in Tab 3 → Math #3–#5!)`,
  },
  bb_d4_eng: {
    summary: 'Focus Essay #3 (Banking Cybersecurity) + Translation #2',
    body: `• Anchor essay around SWIFT/ransomware/CATO risks → Zero Trust, MFA, DevSecOps, HSM, 24×7 SOC + BGD e-GOV CIRT + ISO 27001. (Tab 3 → Essay #3 & Translation #2!)`,
  },

  // DAY 5 (Jan 4)
  bb_d5_ict1: {
    summary: '7-Step IT BCDR/DRP Plan, Tiers I–IV & PUE (Domain #16)',
    body: `• 7 Steps (SO IT May 24 Q19): (1) DR team, (2) Asset inventory, (3) BIA/Risk, (4) RPO/RTO targets, (5) Alternate Hot/Warm site & backups, (6) Failover runbooks, (7) Tabletop & live DR drills.
• Tiers: I (99.671%), II (99.741%), III (99.982% concurrent maint.), IV (99.995% fault-tolerant 2N+1).
• PUE = Total Facility Energy / IT Equipment Energy (ideal → 1.0). Hot/Cold aisle + FM-200 fire suppression.`,
  },
  bb_d5_ict2: {
    summary: 'Cloud Models, Hypervisors & Docker vs. VM (Domain #17)',
    body: `• IaaS (VM/storage/net) vs PaaS (app platform) vs SaaS (ready app). Shared Responsibility: Provider secures OF the cloud; Bank secures IN the cloud.
• Type 1 (Bare-Metal: ESXi/KVM) vs Type 2 (Hosted: VirtualBox).
• Docker shares host kernel (fast, MB, Docker volumes persist data) vs VM boots guest OS (GB, hardware isolation). Kubernetes orchestrates Pods.`,
  },
  bb_d5_stats: {
    summary: 'Binomial, Poisson & Normal Z-Score Solutions',
    body: `• Binomial (n=4, p=0.1): P(X=0)=0.9⁴=0.6561; P(X≥1)=0.3439.
• Poisson (λ=2, k=3): e⁻²·2³/3! = 0.1353×8/6 ≈ 0.1804.
• Normal (μ=200, σ=25): X=250 → Z=+2.0; 150–250 ms covers μ±2σ ≈ 95%. (Tab 3 → Stats #6–#8!)`,
  },
  bb_d5_eng: {
    summary: 'Focus Essay #4 (Cloud & Data Sovereignty)',
    body: `• Balance hybrid-cloud elasticity & Kubernetes agility with in-country data residency, BYOK/HSM encryption, vendor lock-in exit plans, and regulator audit rights. (Tab 3 → Essay #5!)`,
  },

  // DAY 6 (Jan 5)
  bb_d6_ict1: {
    summary: '4 Past-Paper C/C++ Coding Solutions',
    body: `• Matrix Multiplication C[i][j] += A[i][k]*B[k][j] (O(mnp)) + track maxVal.
• Row Sum / Col Sum: nested loops summing rowsum += arr[i][j] and colsum += arr[j][i].
• Primes 1..n: check divisors i*i <= num (O(n√n)).
• Fibonacci: Naive recursion O(2^n) vs. Iterative DP O(n) Time, O(1) Space. (Exact code in Tab 2 → C/C++ Pack!)`,
  },
  bb_d6_ict2: {
    summary: 'OOP Design, Circle Class & SOLID Anchor',
    body: `• Encapsulation (data hiding, modularity) + Inheritance (reusability, extensibility, polymorphism).
• Circle Class (Officer IT Oct 24 Q9): private radius, centerX, centerY; public Circle(), getArea(), getPerimeter(), translate(dx, dy).
• SOLID: SRP, OCP, LSP (subclass substitutable for superclass), ISP, DIP. Observer (Behavioral), Singleton/Factory (Creational).`,
  },
  bb_d6_math: {
    summary: 'Pipes, Men/Boys Work, Boats & Train Solutions',
    body: `• Pipes 4h & 6h: 1/(1/4 + 1/6) = 12/5 = 2.4h.
• 3 men = 5 boys (40d) → 6m+10b = 20 boys → 5×40/20 = 10 days.
• Boats: D=72/4=18, U=48/6=8 → Still=(18+8)/2=13 km/h, Stream=5 km/h.
• Train: (150+250)m / 20 m/s = 20s. (Tab 3 → Math #6–#8, #15!)`,
  },
  bb_d6_eng: {
    summary: 'B→E Economic & Fintech Translations',
    body: `• Practice Tab 3 → Translation #3 (Cashless Economy) & #4 (Fintech & Financial Inclusion) strictly within 6 mins each.`,
  },

  // DAY 7 (Jan 6)
  bb_d7_ict1: {
    summary: 'Postfix Evaluation, Linked List & BST Traversals',
    body: `• Infix 12/(7-3)+2 → Postfix 12 7 3 - / 2 + → Evaluate = 5.
• Reverse Singly Linked List: prev=NULL, curr=head; loop save next, curr->next=prev, advance prev & curr (O(n), O(1)).
• BST Inorder = sorted; Preorder = root first; Postorder = root last; AVL guarantees O(log n) worst-case vs skewed BST O(n).`,
  },
  bb_d7_ict2: {
    summary: 'Graph Algorithms, Sorting Table & DP vs. Greedy',
    body: `• BFS (Queue, unweighted shortest path) vs DFS (Stack, Back Edge = cycle in directed graph).
• Dijkstra (non-negative) vs Bellman-Ford (negative weights); Kruskal/Prim (MST).
• Greedy makes locally optimal choices (fails on coins {1,3,4} for target 6: 4+1+1=3 vs DP optimal 3+3=2). DP solves overlapping subproblems + optimal substructure (0/1 Knapsack).`,
  },
  bb_d7_stats: {
    summary: 'Karl Pearson Correlation & Linear Regression Worked Answer',
    body: `• X={1,2,3,4,5}, Y={2,4,5,4,5}: n=5, Σx=15, Σy=20, Σx²=55, Σy²=86, Σxy=66.
• r = 30 / √(50×30) = 30 / 38.73 ≈ +0.775.
• Slope b = 30/50 = 0.6; Intercept a = 4 - 0.6(3) = 2.2 → y = 2.2 + 0.6x → ŷ(6) = 5.8. (Tab 3 → Stats #4 & #5!)`,
  },
  bb_d7_eng: {
    summary: 'Focus Essay #5 (Cashless Economy)',
    body: `• Highlight BD-RTGS/BEFTN/NPSB/Binimoy/Bangla QR + micro-merchant credit history → hurdles (MDR fees, interoperability, rural broadband, phishing) → incentives + literacy. (Tab 3 → Essay #2!)`,
  },

  // DAY 8 (Jan 7)
  bb_d8_ict1: {
    summary: 'K-Map Minimization & Digital Logic Essentials',
    body: `• F(A,B,C)=Σm(0,2,4,5,6) → Quad C' + Pair AB' → F = C' + AB'; NAND form = (C·(AB')')'.
• De Morgan: (A+B)' = A'B' and (AB)' = A'+B'.
• MUX 2^n:1 needs n select lines (16:1 → 4). Full Adder = 3 inputs (A, B, Cin), 2 outputs (Sum, Cout). JK Flip-Flop: J=1, K=1 → Toggle.`,
  },
  bb_d8_ict2: {
    summary: '12-Bit DAC, Direct-Mapped Cache & COA Numericals',
    body: `• 12-bit DAC (0–3.3V): 3.3 / 2^12 = 3.3 / 4096 ≈ 0.806 mV.
• 16 KB Direct-Mapped Cache, 4-word (16B) block, 32-bit addr: 1,024 blocks (Index 10, Offset 4, Tag 18) → 1,024 × (128+18+1) = 150,528 bits.
• Write-Back (updates cache only, uses dirty bit) vs Write-Through. Pipeline Hazards: Structural, Data, Control. RAID 0/1/5/6/10.`,
  },
  bb_d8_math: {
    summary: 'Ratio, Mixture & Age Worked Solutions',
    body: `• Milk:Water 7:4 + 18L water → 7:10 ⇒ 6 parts = 18 → 1 part = 3 → Milk = 21 L.
• Father=3x, Son=x; 3x+12 = 2(x+12) → x=12, Father=36. (Tab 3 → Math #9 & #10!)`,
  },
  bb_d8_eng: {
    summary: 'B→E AI & Data Center Translations',
    body: `• Practice Tab 3 → Translation #5 (AI & Big Data Fraud) & #6 (Data Center & DRP) within 6 minutes each.`,
  },

  // DAY 9 (Jan 8)
  bb_d9_ict1: {
    summary: 'Subnetting, VLSM & Routing Protocols',
    body: `• /24 → 4 subnets = /26 (255.255.255.192), 62 hosts each (.0, .64, .128, .192).
• VLSM for 100/50/25/10 hosts: assign largest first → /25 (126), /26 (62), /27 (30), /28 (14).
• RIP (Distance-Vector, Hop Count max 15) | OSPF (Link-State, Dijkstra, Cost) | BGP (Path-Vector, TCP 179, inter-AS). IPv4 ARP vs IPv6 NDP.`,
  },
  bb_d9_ict2: {
    summary: 'OSI/TCP-IP PDU, Multiplexing & Channel Formulas',
    body: `• PDUs: L7–5 Data → L4 Segment (TCP)/Datagram (UDP) → L3 Packet → L2 Frame → L1 Bit.
• Multiplexing: FDM (frequency bands — analog), TDM (time slots — digital), WDM (light wavelengths — optical fiber).
• Shannon Capacity: C = B · log2(1 + SNR) (e.g., 3 MHz × log2(32) = 15 Mbps). PCM Bitrate = fs × bits/sample (8 kHz × 8 = 64 kbps).`,
  },
  bb_d9_stats: {
    summary: 'Hypothesis Testing Z-Test, Chi-Square & Error Table',
    body: `• Z = (x̄ - μ₀)/(σ/√n) = (42.5-40)/(6/6) = 2.50 > 1.96 → Reject H₀.
• Chi-Square = Σ(O-E)²/E = 28/10 = 2.80 < 11.07 → Fail to Reject H₀.
• Type I (α) = rejecting true H₀; Type II (β) = failing to reject false H₀. p-value < α ⇒ Reject H₀. (Tab 3 → Stats #9 & #10!)`,
  },
  bb_d9_eng: {
    summary: 'Focus Essay #6 (Inflation & Macroeconomic Stability)',
    body: `• Structure: Inflation & forex pressures → Market-aligned interest/FX rates + formal remittance rails → Supply-chain reform, NPL reduction, digital tax & IT export diversification. (Tab 3 → Essay #6!)`,
  },

  // DAY 10 (Jan 9)
  bb_d10_ict1: {
    summary: 'OS Scheduling, Single-Process Deadlock & Linux Internals',
    body: `• Single-Process Deadlock (Officer IT Oct 24 Q7): YES — thread re-acquires a non-reentrant mutex it already holds.
• SJF gives min avg waiting time; Priority causes starvation → Aging fixes it.
• Thread private = Stack & Registers (Code/Data/Heap shared). fork() n times = 2^n - 1 new children. TLB EAT = h(t+m)+(1-h)(t+2m). chmod r=4,w=2,x=1.`,
  },
  bb_d10_ict2: {
    summary: 'SE Use-Case, Testing Metrics & Client-Server / REST',
    body: `• Use-Case Diagram: Customer + Payment Gateway; Browse → Checkout → <<include>> Authorize Payment → Confirm Email.
• DRE = E/(E+D)×100; Cyclomatic V(G) = E - N + 2P; High Cohesion + Low Coupling.
• 3-Tier Client-Server + REST Statelessness + HTTP 201/401/403/429/502/503 + JWT (Header.Payload.Signature) + CORS + WebSocket.`,
  },
  bb_d10_math: {
    summary: 'Algebra, Quadratic, LCM & Clock/Train Solutions',
    body: `• x+1/x=3 ⇒ x²+1/x²=7, x³+1/x³=18 ⇒ x⁵+1/x⁵ = 7×18 - 3 = 123.
• Equal roots x²-6x+k=0 ⇒ 36-4k=0 ⇒ k=9.
• LCM(5,6,8)=120; 120(4)+4 = 484 (divisible by 11). Clock at 8:25 = |240 - 137.5| = 102.5°. (Tab 3 → Math #12–#15!)`,
  },
  bb_d10_eng: {
    summary: 'B→E Remittance & Good Governance Translations',
    body: `• Practice Tab 3 → Translation #7 (Remittance & Forex) & #8 (Automation & Good Governance) in 6 mins each.`,
  },

  // DAY 11 (Jan 10)
  bb_d11_ict1: {
    summary: 'Emerging Tech Master Anchor (Domain #10)',
    body: `• Supervised (KNN, SVM, RF) vs Unsupervised (K-Means, PCA) vs RL (Q-Learning, DQN).
• Blockchain: Hash chaining + P2P consensus + 5 business benefits (immutability, speed, cost, audit, Smart Contracts).
• GenAI: Transformer Self-Attention, Hallucination, Temperature 0.0, RAG + Vector DB (Pinecone), MCP (JSON-RPC 2.0).`,
  },
  bb_d11_ict2: {
    summary: '17-Domain Zero-Blind-Spot Verification Checklist',
    body: `Confirm you can write 5 crisp bullet points from memory on ALL 17 official domains:
1.DSA  2.Digital/Algo  3.SE  4.OOP/C++  5.DBMS/SQL  6.Client-Server/Web  7.Secure Prog  8.Cybersec  9.Net/OS  10.Emerging Tech  11.Fintech  12.Payment Systems  13.Big Data  14.Data Security  15.CBDC  16.Data Centre  17.Cloud & Virtualization.`,
  },
  bb_d11_stats: {
    summary: '12-Formula Blank-Paper Statistics Recall Check',
    body: `Verify all 12 formulas in Tab 3 without peeking: Mean, Grouped Median, σ²/s², CV, Bayes, Binomial, Poisson, Z-score, Karl Pearson r, Regression y=a+bx, Z-test, Chi-Square.`,
  },
  bb_d11_math: {
    summary: '14-Min Speed Target for 20-Mark General Math',
    body: `Pick 4 unseen problems from Tab 3 → General Math (#1–#15) and finish all 4 in 14 minutes flat (3.5 mins each) with clean boxed answers.`,
  },

  // DAY 12 (Jan 11)
  bb_d12_ict1: {
    summary: 'Model Test Part 1 Execution (85 Mins Strict Cap)',
    body: `Open Tab 4 ("200-Mark Model Test"), start the 120-minute countdown timer, and hand-write Q1–Q15 (150 marks) in 85 minutes (~5.5 mins/question). Don’t over-write any single question!`,
  },
  bb_d12_eng: {
    summary: 'Model Test Parts 2 & 3 Execution (14 Mins Strict Cap)',
    body: `Complete Q16 (Focus Writing, 8 mins, ~175 words) and Q17 (B→E Translation, 6 mins) inside Tab 4 immediately after ICT (or first if you prefer warming up with English).`,
  },
  bb_d12_stats: {
    summary: 'Model Test Part 4 Execution (7 Mins Strict Cap)',
    body: `Solve Q18 (Mean/σ²/σ/CV) and Q19 (Bayes + Type I/II Error) inside Tab 4 in 7 minutes flat.`,
  },
  bb_d12_math: {
    summary: 'Model Test Part 5 (14 Mins) + Honest Self-Audit',
    body: `Solve Q20–Q23 (20 marks), stop at 00:00:00, click "Reveal All Answers" in Tab 4, and enter honest scores for every question. Target: 140+ / 200 (105+ ICT, 35+ Non-ICT).`,
  },

  // DAY 13 (Jan 12)
  bb_d13_ict1: {
    summary: 'Core CS Patch Protocol',
    body: `Re-solve every Core CS question where you scored <7/10 or exceeded 6 minutes in the 200-mark mock—especially SQL JOIN tables, C/C++ syntax, K-Map, Cache bits (150,528), and Subnetting.`,
  },
  bb_d13_ict2: {
    summary: '5-Minute Bullet Templates for BB-Specific Domains',
    body: `Compress CBDC, BD Payment Systems, Secure Programming fixes, Big Data 5Vs/Spark, 0-Bit Loss Data Security, and Tier-IV BCDR into crisp 5-minute hand-writable templates (table + 1 diagram + 4 bullets each).`,
  },
  bb_d13_stats: {
    summary: 'Statistics & Math Zero-Error Patch',
    body: `Re-verify calculation steps on Bayes’ Theorem, Correlation r, Chi-Square, CI-SI difference, and Set Theory—zero arithmetic slips on Jan 15!`,
  },
  bb_d13_eng: {
    summary: 'Sub-14-Minute 20-Mark English Calibration',
    body: `Write 1 unseen 175-word essay in 8 mins + 1 B→E translation in 6 mins; check subject-verb agreement and active verbs.`,
  },

  // DAY 14 (Jan 13)
  bb_d14_ict1: {
    summary: '45-Min Core CS Speed Sprint Key',
    body: `Time 8 mixed Core CS questions at 5.5 minutes each = 44 minutes. Focus on clean legibility and zero blank sub-parts.`,
  },
  bb_d14_ict2: {
    summary: '30-Min Banking IT Speed Sprint Key',
    body: `Write 5 high-probability BB topics in 6 minutes each (CBDC, BD Payment Switches, Secure Coding, 0-Bit Loss DRP, Big Data/Cloud) to lock in exam-hall writing speed.`,
  },
  bb_d14_stats: {
    summary: '21-Min Stats + Math Combined Sprint',
    body: `Simulate the exact 21-minute numerical block (2 Statistics Qs in 7m + 4 Math Qs in 14m) with clean formula-first presentation.`,
  },
  bb_d14_eng: {
    summary: '6 Focus Essay Hooks & Key Banking Vocab Review',
    body: `Skim all 6 essays & 8 translations in Tab 3: CBDC, Cashless Economy, Banking Cybersecurity, AI & Big Data, Cloud Sovereignty, Inflation/Remittance.`,
  },

  // DAY 15 (Jan 14 — Exam Eve)
  bb_d15_ict1: {
    summary: 'Core CS Formula & Complexity Final Skim',
    body: `CIDR (/26=62, /27=30, /28=14) | Cache bits = Blocks × (Data+Tag+Valid) | 12-bit DAC = V/4096 | Merge O(n log n) Stable | SQL: FROM→JOIN→WHERE→GROUP BY→HAVING→SELECT→ORDER BY | Single-process self-deadlock.`,
  },
  bb_d15_ict2: {
    summary: 'Banking ICT & Modern Stack Final Skim',
    body: `CBDC (Two-tier, Retail/Wholesale, Account/Token) | BD-RTGS, BEFTN, NPSB, BACPS, Binimoy, Bangla QR, SWIFT ISO 20022 | Digital Sig (Sign=Sender Private) | 0-Bit Loss (Sync Repl. RPO=0, Tier IV 99.995%, PUE) | OWASP Parameterized Queries + Salted Argon2.`,
  },
  bb_d15_stats: {
    summary: 'Statistics & Math Formula Anchor',
    body: `CV = SD/Mean×100% | Bayes P(F|A) | Normal 68-95-99.7 | Reject H₀ if |Z|>1.96 | Type I (α) vs Type II (β) | 2-yr CI-SI = P(r/100)² | Clock |30H-5.5M| | Equal roots b²-4ac=0.`,
  },
  bb_d15_eng: {
    summary: 'Jan 15 Exam-Hall 2-Hour Battle Checklist',
    body: `Pack tonight: Admit Card, NID, 3 fast black pens, ruler (for crisp tables!), analog watch, allowed calculator.
On Jan 15 (120 mins for 200 marks):
  • Start with your fastest guaranteed marks (Math 14m + Stats 7m OR ICT first if fresh), strictly obeying your time caps (ICT 85m | Math 14m | Stats 7m | Focus 8m | Trans 6m).
  • NEVER spend >6 mins on a 10-mark ICT question—use tables & diagrams, never leave ANY question blank!
  • Sleep 8 hours tonight—you cleared Preli, now finish strong!`,
  },
};
