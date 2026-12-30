export type Model200SectionKey = 'ict' | 'focus' | 'translation' | 'statistics' | 'math';

export interface Model200Question {
  id: string;
  number: string;
  section: Model200SectionKey;
  domainTag: string;
  marks: number;
  title: string;
  prompt: string;
  rubric: string;
  modelAnswer: string;
}

export interface Model200Section {
  key: Model200SectionKey;
  title: string;
  totalMarks: number;
  recommendedMinutes: number;
  instructions: string;
  questions: Model200Question[];
}

export const MODEL_200_META = {
  title: 'Bangladesh Bank AD (ICT) — Full 200-Mark Written Model Test',
  totalMarks: 200,
  durationMinutes: 120,
  meritTarget: 140,
  passFloor: 100,
  subtitle: 'Exact official Jan 15, 2027 blueprint: ICT 150 (all 17 domains) + Focus Writing 10 + B→E Translation 10 + Statistics 10 + General Math 20 | Strict 2 Hours (120 mins).',
};

export const MODEL_200_SECTIONS: Model200Section[] = [
  {
    key: 'ict',
    title: 'Part 1 — ICT Core & Banking/Emerging Tech (15 Questions × 10 = 150 Marks)',
    totalMarks: 150,
    recommendedMinutes: 85,
    instructions: 'Pace strictly at ~5.5 minutes per 10-mark question. Use crisp comparison tables, box diagrams, uppercase SQL, and short clean C/C++ snippets.',
    questions: [
      {
        id: 'm200_q1',
        number: 'Q1',
        section: 'ict',
        domainTag: 'Domain #1: Data Structures',
        marks: 10,
        title: 'Infix→Postfix Conversion, BST Traversals & Sorting Complexity',
        prompt:
          '(a) Convert the infix expression P = 12 / (7 - 3) + 2 to postfix and evaluate it step-by-step using a stack. (4)\n(b) Keys 8, 3, 10, 1, 6, 14 are inserted in order into an empty BST. Write its Inorder, Preorder, and Postorder traversals. (3)\n(c) Compare Merge Sort, Quick Sort, and Heap Sort in a concise table (Worst Time, Extra Space, Stability). (3)',
        rubric: 'Postfix 12 7 3 - / 2 + & evaluation = 5 (4) + 3 exact traversals (3) + Accurate 3-row table (3).',
        modelAnswer: `(a) Infix → Postfix: 12 / (7 - 3) + 2  ⇒  12 7 3 - / 2 +
Stack Evaluation: Push 12, 7, 3 → '-' gives 4 → '/' gives 12/4 = 3 → Push 2 → '+' gives 5. Final = 5.

(b) BST (Root 8; Left 3[1,6]; Right 10[-,14]):
• Inorder (L-Root-R, sorted): 1, 3, 6, 8, 10, 14
• Preorder (Root-L-R): 8, 3, 1, 6, 10, 14
• Postorder (L-R-Root): 1, 6, 3, 14, 10, 8

(c) Sorting Comparison:
• Merge Sort: Worst O(n log n) | Space O(n) | Stable: Yes
• Quick Sort: Worst O(n²) | Space O(log n) | Stable: No
• Heap Sort: Worst O(n log n) | Space O(1) | Stable: No`,
      },
      {
        id: 'm200_q2',
        number: 'Q2',
        section: 'ict',
        domainTag: 'Domain #2: Digital Logic & Algorithms',
        marks: 10,
        title: 'K-Map Minimization, 12-Bit DAC Resolution & Dijkstra vs. Bellman-Ford',
        prompt:
          '(a) Minimize F(A,B,C) = Σm(0,2,4,5,6) using a K-Map and express it using NAND gates. (4)\n(b) Calculate the voltage resolution of a 12-bit DAC over 0 to 3.3V. (3)\n(c) State the difference between Dijkstra’s and Bellman-Ford shortest-path algorithms. (3)',
        rubric: 'Minimized F = C\' + AB\' + NAND form (4) + 3.3/4096 ≈ 0.806 mV (3) + Negative-weight & complexity distinction (3).',
        modelAnswer: `(a) K-Map Groups: Quad {0,2,4,6} = C'; Pair {4,5} = A·B' → Minimized F = C' + A·B'.
NAND-only form (De Morgan): F = (C · (A·B')')' (1 NAND inverter for B', 1 NAND for (A·B')', 1 final NAND).

(b) 12-bit DAC Resolution:
Levels = 2^12 = 4,096.
Resolution = 3.3 V / 4,096 = 0.00080566 V ≈ 0.806 mV.

(c) Dijkstra vs. Bellman-Ford:
• Dijkstra uses a greedy Min-Heap approach in O((V+E) log V), requiring NON-NEGATIVE edge weights.
• Bellman-Ford uses dynamic programming edge relaxation in O(VE), supports NEGATIVE weights, and detects negative-weight cycles.`,
      },
      {
        id: 'm200_q3',
        number: 'Q3',
        section: 'ict',
        domainTag: 'Domain #3: Software Engineering',
        marks: 10,
        title: 'Agile vs. Waterfall Scenario, Use-Case Diagram & Testing Metrics',
        prompt:
          '(a) Your bank needs to launch a new mobile wallet module rapidly with evolving compliance rules. Choose between Waterfall and Agile, justifying your choice. (3)\n(b) List the actors and key use cases for an Online Checkout & Payment Authorization system. (3)\n(c) Differentiate Verification vs. Validation, and calculate DRE if 24 defects are caught before release and 6 after release. (4)',
        rubric: 'Agile justification (3) + Actors & checkout/auth use cases (3) + Verif/Valid distinction + DRE = 80% (4).',
        modelAnswer: `(a) Choose Agile (Scrum): Waterfall requires locked requirements upfront and deploys only at the end. Agile delivers working increments in short Sprints, absorbs evolving central-bank compliance changes safely, and enables early stakeholder feedback.

(b) Online Checkout Use-Case Elements:
• Actors: Customer, Payment Gateway / Card Issuer.
• Use Cases: Browse Catalog, Add to Cart, Enter Shipping Info, Calculate Pricing, Submit Payment → <<include>> Authorize Card → Confirm Order & Send Email Receipt.

(c) Verification vs. Validation & DRE:
• Verification: "Are we building the product right?" (code reviews, static specs).
• Validation: "Are we building the right product?" (user acceptance / beta testing).
• DRE = 24 / (24 + 6) × 100 = 24 / 30 × 100 = 80%.`,
      },
      {
        id: 'm200_q4',
        number: 'Q4',
        section: 'ict',
        domainTag: 'Domain #4: Structured & OOP Programming',
        marks: 10,
        title: 'C/C++ Coding (Primes 1..n & Fibonacci DP) + OOP & LSP',
        prompt:
          '(a) Write a C/C++ program to print all prime numbers from 1 to n cleanly. (4)\n(b) Explain why naive recursive Fibonacci is O(2^n) and write an O(n) iterative/DP version. (3)\n(c) Differentiate Compile-time vs. Runtime Polymorphism and define the Liskov Substitution Principle (LSP). (3)',
        rubric: 'Working O(n√n) prime code (4) + O(n) DP Fib + complexity explanation (3) + Overloading/Virtual Overriding + LSP (3).',
        modelAnswer: `(a) Primes 1 to n (C/C++):
void printPrimes(int n) {
    for (int num = 2; num <= n; num++) {
        bool isP = true;
        for (int i = 2; i * i <= num; i++)
            if (num % i == 0) { isP = false; break; }
        if (isP) printf("%d ", num);
    }
}

(b) Fibonacci DP: Naive recursion recomputes overlapping subproblems (F(n-1)+F(n-2) → binary recursion tree of size O(2^n)). Iterative DP stores only the previous 2 values:
long long fib(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) { c = a + b; a = b; b = c; }
    return b; // Time: O(n), Space: O(1)
}

(c) Polymorphism & LSP: Compile-time = Method/Operator Overloading; Runtime = Virtual Method Overriding (vtable). LSP = Subclass objects must be substitutable for superclass objects without breaking program correctness.`,
      },
      {
        id: 'm200_q5',
        number: 'Q5',
        section: 'ict',
        domainTag: 'Domain #5: DBMS & SQL',
        marks: 10,
        title: 'SQL JOIN Output Tracing, Subqueries & Indexing Trade-Off',
        prompt:
          '(a) Customers: (1, Rahim), (3, Belal), (5, Helal). Orders: (oid=2, amt=500, cid=3), (oid=4, amt=800, cid=5), (oid=5, amt=150, cid=8). Write the SQL and exact row counts/outputs for INNER JOIN and LEFT JOIN. (4)\n(b) Write an SQL query to find the 2nd highest distinct salary from Employee(emp_id, dept_id, salary). (3)\n(c) Does database indexing ALWAYS make applications faster? Explain briefly. (3)',
        rubric: 'INNER (2 rows) & LEFT (3 rows incl. Rahim NULL) (4) + Standard 2nd highest query (3) + Write penalty & storage trade-off (3).',
        modelAnswer: `(a) SQL & Output:
• INNER JOIN: SELECT c.cid, c.name, o.oid, o.amt FROM Customers c INNER JOIN Orders o ON c.cid = o.cid;
  Output (2 rows): (3, Belal, 2, 500) and (5, Helal, 4, 800).
• LEFT JOIN: Replace INNER with LEFT.
  Output (3 rows): (3, Belal, 2, 500), (5, Helal, 4, 800), (1, Rahim, NULL, NULL).

(b) 2nd Highest Distinct Salary:
SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);

(c) Does Indexing Always Speed Up Apps? — NO!
While B+ Tree indexes accelerate SELECT/WHERE/JOIN queries from O(n) to O(log n), they SLOW DOWN write operations (INSERT, UPDATE, DELETE must update every index), consume extra disk/RAM, and add overhead on tiny or low-cardinality tables.`,
      },
      {
        id: 'm200_q6',
        number: 'Q6',
        section: 'ict',
        domainTag: 'Domain #5: Normalization & Warehousing',
        marks: 10,
        title: 'Normalization (1NF→3NF) & Database vs. Data Warehouse vs. Data Mining',
        prompt:
          '(a) Normalize ProjectLog(EmpID, EmpName, DeptID, DeptName, ProjID, ProjTitle, Hours) up to 3NF (FDs: EmpID→EmpName,DeptID,DeptName; DeptID→DeptName; ProjID→ProjTitle; (EmpID,ProjID)→Hours). (6)\n(b) Compare Database (OLTP), Data Warehouse (OLAP), and Data Mining in 3 crisp bullets. (4)',
        rubric: '1NF PK + 2NF partial removal + 3NF transitive removal into 4 clean tables (6) + Crisp OLTP/OLAP/Mining comparison (4).',
        modelAnswer: `(a) Normalization:
• 1NF: Atomic fields; Composite PK = (EmpID, ProjID).
• 2NF (Remove partial FDs on EmpID & ProjID):
  Employee(EmpID [PK], EmpName, DeptID, DeptName) | Project(ProjID [PK], ProjTitle) | Assignment(EmpID [PK,FK], ProjID [PK,FK], Hours).
• 3NF (Remove transitive FD EmpID → DeptID → DeptName):
  Department(DeptID [PK], DeptName)
  Employee(EmpID [PK], EmpName, DeptID [FK])
  Project(ProjID [PK], ProjTitle)
  Assignment(EmpID [PK,FK], ProjID [PK,FK], Hours)

(b) DB vs. Data Warehouse vs. Data Mining:
• Database (OLTP): Normalized live operational store handling fast day-to-day CRUD (Core Banking).
• Data Warehouse (OLAP): Subject-oriented, historical integrated repository loaded via ETL for BI & central-bank reporting.
• Data Mining: Analytical process discovering hidden patterns, anomalies, and predictive insights (fraud/churn) from warehoused data.`,
      },
      {
        id: 'm200_q7',
        number: 'Q7',
        section: 'ict',
        domainTag: 'Domain #6: Client-Server & Web Programming',
        marks: 10,
        title: '3-Tier Client-Server Architecture, REST Principles & HTTP Status Codes',
        prompt:
          '(a) Draw/describe a 3-Tier Client-Server architecture for a web banking portal. (4)\n(b) List 4 core REST constraints and explain why GET/PUT/DELETE are idempotent while POST is not. (3)\n(c) State the exact meaning of HTTP status codes: 201, 401, 403, 429, 502, 503. (3)',
        rubric: '3 tiers with clear roles (4) + REST constraints & idempotency (3) + All 6 exact codes (3).',
        modelAnswer: `(a) 3-Tier Client-Server Architecture:
  [Presentation Tier: Web/Mobile UI] <--HTTPS/REST--> [Application Tier: Stateless API / Auth / Business Logic] <--SQL/TLS--> [Data Tier: RDBMS + Redis Cache]
  Benefits: Independent scaling, security isolation (DB hidden in private subnet), easier maintenance.

(b) REST & Idempotency:
• Constraints: Statelessness, Client-Server separation, Cacheability, Uniform Interface.
• Idempotency: Repeating GET, PUT, or DELETE produces the same server state; repeating POST typically creates duplicate resources/transactions (requires Idempotency Keys in banking APIs!).

(c) HTTP Codes: 201 Created | 401 Unauthorized (unauthenticated) | 403 Forbidden (authenticated, no permission) | 429 Too Many Requests (rate limited) | 502 Bad Gateway (invalid upstream response) | 503 Service Unavailable (overloaded/maintenance).`,
      },
      {
        id: 'm200_q8',
        number: 'Q8',
        section: 'ict',
        domainTag: 'Domain #7: Secure Programming',
        marks: 10,
        title: 'Secure Coding Fixes (SQLi, XSS, CSRF, Buffer Overflow & Passwords)',
        prompt:
          'Explain how a developer prevents each of the following 5 vulnerabilities at the code level (include brief code/syntax where applicable): (1) SQL Injection, (2) Stored XSS, (3) CSRF, (4) C Buffer Overflow, (5) Password Database Compromise. (2×5 = 10)',
        rubric: '2 marks per exact code-level control (Parameterized Query, Output Encoding/CSP, Anti-CSRF+SameSite, strncpy/fgets, Salted Argon2/bcrypt).',
        modelAnswer: `1. SQL Injection: Use Parameterized Queries / Prepared Statements so user input is bound as data, never executable SQL:
   cursor.execute("SELECT * FROM accounts WHERE id = %s", (acc_id,))
2. Stored XSS: Apply context-aware output encoding (HTML-escape <, >, &, "), avoid innerHTML, enforce Content-Security-Policy (CSP) and HttpOnly cookies.
3. CSRF: Embed unpredictable server-validated Anti-CSRF synchronizer tokens in forms/headers + set SameSite=Strict/Lax on session cookies.
4. C Buffer Overflow: Replace unsafe gets()/strcpy() with bounded fgets(buf, sizeof(buf), stdin) and strncpy()/snprintf(); enable compiler stack canaries, ASLR & NX/DEP.
5. Password Compromise: Never store plaintext/MD5/SHA-1; hash each password with a unique cryptographic salt using a slow memory-hard KDF (Argon2id or bcrypt).`,
      },
      {
        id: 'm200_q9',
        number: 'Q9',
        section: 'ict',
        domainTag: 'Domain #8: Internet & Cybersecurity',
        marks: 10,
        title: 'Digital Signature Diagram, Symmetric vs. Asymmetric & Banking Cyber Threats',
        prompt:
          '(a) Sketch and explain how Public-Key Cryptography with a Hash Function creates a Digital Signature ensuring Integrity, Authenticity, and Non-repudiation. (5)\n(b) Identify 5 critical cyber threats facing a bank-hosted application (e.g., Ransomware, DDoS, Phishing, CATO, ATM Cash-Out) and one key mitigation for each. (5)',
        rubric: 'Accurate hash + Sender Private Key sign / Sender Public Key verify flow (5) + 5 threats with accurate mitigations (5).',
        modelAnswer: `(a) Digital Signature Flow:
  Sender: [Msg M] --SHA-256--> [Hash H] --Encrypt(Sender Private Key)--> [Signature S] → Send (M, S).
  Receiver: Computes H1 = SHA-256(M) and decrypts S using (Sender Public Key) → H2.
  If H1 == H2: Proves M wasn't altered (Integrity), came from Sender (Authenticity), and Sender cannot deny signing (Non-repudiation).

(b) 5 Banking Cyber Threats & Mitigations:
1. Ransomware → Offline immutable 3-2-1 backups + EDR + network micro-segmentation.
2. DDoS → Anycast CDN scrubbing + rate limiting (HTTP 429) + WAF.
3. Phishing / Social Engineering → Staff security training + FIDO2 MFA + DMARC/SPF/DKIM.
4. Corporate Account Takeover (CATO) → Maker-Checker dual authorization + velocity limits + SIEM alerts.
5. ATM Cash-Out / Card Skimming → EMV chip cards + HSM PIN verification + real-time switch anomaly blocking.`,
      },
      {
        id: 'm200_q10',
        number: 'Q10',
        section: 'ict',
        domainTag: 'Domain #9: Networking, Architecture & OS',
        marks: 10,
        title: 'IPv4 Subnetting, Cache Total Bits, Deadlock & SJF Scheduling',
        prompt:
          '(a) Subnet 192.168.20.0/24 into 4 equal subnets (give new mask, usable hosts, and all 4 ranges). (4)\n(b) Calculate total bits in a 16 KB Direct-Mapped Cache with 4-word (16-byte) blocks & 32-bit addresses. (3)\n(c) Can deadlock occur with ONLY a single process? Briefly explain + list the 4 Coffman conditions. (3)',
        rubric: '/26 (255.255.255.192), 62 hosts, 4 exact ranges (4) + 150,528 bits (3) + YES self-deadlock + 4 conditions (3).',
        modelAnswer: `(a) Subnetting 192.168.20.0/24 into 4 Subnets:
Borrow 2 bits → /26 (255.255.255.192), block 64, 62 usable hosts each:
  1) .0 (.1–.62, bcast .63)   |  2) .64 (.65–.126, bcast .127)
  3) .128 (.129–.190, .191)   |  4) .192 (.193–.254, .255)

(b) Direct-Mapped Cache Bits:
16 KB / 16 B = 1,024 blocks (Index = 10 bits; Offset = 4 bits; Tag = 32 - 14 = 18 bits).
Per block = 128 (data) + 18 (tag) + 1 (valid) = 147 bits → Total = 1,024 × 147 = 150,528 bits.

(c) Single-Process Deadlock: YES — if a thread acquires a non-reentrant mutex/lock and tries to acquire the same lock again before releasing it, it self-deadlocks forever.
4 Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.`,
      },
      {
        id: 'm200_q11',
        number: 'Q11',
        section: 'ict',
        domainTag: 'Domain #10: Emerging Technologies',
        marks: 10,
        title: 'ML Paradigms, Blockchain Benefits & Modern GenAI (Transformer/RAG/MCP)',
        prompt:
          '(a) Compare Supervised, Unsupervised, and Reinforcement Learning (Data, Goal, 2 accurate algorithms each). (4)\n(b) Explain how Blockchain guarantees immutability and list 4 business benefits in finance. (3)\n(c) Briefly define Transformer, Hallucination, RAG, and Model Context Protocol (MCP). (3)',
        rubric: 'Accurate table — KNN Supervised, K-Means Unsupervised (4) + Hash chain & 4 benefits (3) + 4 accurate GenAI definitions (3).',
        modelAnswer: `(a) ML Comparison:
• Supervised: Labeled (X,y); predicts class/value (Random Forest, SVM, KNN, Logistic Reg.).
• Unsupervised: Unlabeled (X); finds clusters/structure (K-Means, PCA, DBSCAN).
• Reinforcement (RL): Environment feedback; maximizes reward (Q-Learning, DQN).

(b) Blockchain: Each block hashes (Transactions + Previous Block’s Hash); tampering with any block breaks every downstream hash across distributed P2P nodes. 4 Finance Benefits: Tamper-proof audit trail, faster cross-border settlement, lower intermediary cost, Smart Contract trade-finance automation.

(c) Modern GenAI: Transformer = self-attention neural architecture behind LLMs; Hallucination = confident fabricated answer; RAG = Retrieval-Augmented Generation grounding LLMs with external vector DB facts; MCP = Model Context Protocol (JSON-RPC 2.0) connecting AI apps to external tools/data.`,
      },
      {
        id: 'm200_q12',
        number: 'Q12',
        section: 'ict',
        domainTag: 'Domains #11 & #12: Fintech & Payment Systems',
        marks: 10,
        title: 'Bangladesh Payment Switches, SWIFT ISO 20022 & Traditional vs. Digital Banking',
        prompt:
          '(a) Briefly define the role of BD-RTGS, BEFTN, NPSB, BACPS, Binimoy (IDTP), and SWIFT ISO 20022. (6)\n(b) Contrast Traditional Online Banking vs. Digital Banking (Fintech) and define RegTech vs. SupTech. (4)',
        rubric: '1 mark each for 6 accurate payment systems (6) + Crisp contrast + RegTech/SupTech definitions (4).',
        modelAnswer: `(a) Payment Systems:
• BD-RTGS: Real-time, individual (gross), irrevocable settlement for high-value interbank transfers.
• BEFTN: Batch paperless electronic credit/debit clearing (salaries, utility bills) under BACH.
• NPSB: National Payment Switch Bangladesh for interoperable ATM, POS & instant IBFT.
• BACPS: Electronic cheque clearing using MICR data and cheque imaging under BACH.
• Binimoy (IDTP): Interoperable platform linking Banks, MFS, and PSPs seamlessly.
• SWIFT ISO 20022: Global cross-border interbank messaging network moving to rich XML ISO 20022 standards.

(b) Traditional Online Banking digitizes basic teller actions over legacy CBS silos; Digital Banking is API-first, cloud-native, e-KYC paperless, and AI-personalized. RegTech helps commercial banks automate KYC/AML compliance; SupTech equips Central Banks (Bangladesh Bank) with AI/Big Data for real-time systemic supervision.`,
      },
      {
        id: 'm200_q13',
        number: 'Q13',
        section: 'ict',
        domainTag: 'Domains #13 & #14: Big Data & Data Security',
        marks: 10,
        title: 'Big Data 5 Vs, Hadoop vs. Spark, Data Lake & Banking Data Security',
        prompt:
          '(a) Explain the 5 Vs of Big Data and why Apache Spark outperforms Hadoop MapReduce for real-time banking analytics. (5)\n(b) Explain how a bank secures Data at Rest, Data in Transit, and sensitive cardholder fields (mention AES-256, TLS 1.3, HSM, DLP, Tokenization). (5)',
        rubric: '5 Vs + Spark in-memory DAG vs MapReduce disk I/O (5) + All 3 data states + HSM/DLP/Tokenization (5).',
        modelAnswer: `(a) Big Data & Spark:
• 5 Vs: Volume, Velocity, Variety, Veracity, Value.
• Spark vs. MapReduce: Hadoop MapReduce writes intermediate results to disk (HDFS) between stages, causing high I/O latency. Spark runs in-memory DAG processing (10–100× faster) and natively supports streaming (with Kafka) for millisecond fraud detection.

(b) Banking Data Security:
• Data at Rest: AES-256 Transparent Data Encryption (TDE) with keys protected inside FIPS 140-3 Hardware Security Modules (HSMs).
• Data in Transit: TLS 1.3 with Perfect Forward Secrecy (ECDHE) and IPSec VPNs.
• Field & Exfiltration Controls: Tokenization/Masking replaces raw PAN card numbers (PCI-DSS); Data Loss Prevention (DLP) blocks unauthorized exports; RBAC, Maker-Checker & ISO/IEC 27001 audits enforce governance.`,
      },
      {
        id: 'm200_q14',
        number: 'Q14',
        section: 'ict',
        domainTag: 'Domain #15: CBDC',
        marks: 10,
        title: 'Central Bank Digital Currency (CBDC) — Architecture, Comparison & Policy Risks',
        prompt:
          '(a) Distinguish Retail vs. Wholesale CBDC and draw/explain the Two-Tier (Intermediated) CBDC distribution model. (5)\n(b) Compare CBDC vs. Cryptocurrency vs. MFS, and list 2 key benefits and 2 major risks of launching Digital Taka in Bangladesh. (5)',
        rubric: 'Retail/Wholesale + Two-Tier Central Bank→Commercial Bank→Citizen diagram (5) + Accurate comparison + 2 benefits & 2 risks (5).',
        modelAnswer: `(a) Types & Two-Tier Model:
• Retail CBDC = sovereign digital cash for public P2P & merchant use; Wholesale CBDC = interbank/RTGS institutional settlement.
• Two-Tier Model: [Bangladesh Bank: Mints CBDC & runs Core Ledger] → [Commercial Banks/PSPs: Handle KYC, wallets & customer care] → [Citizens/Merchants]. Preserves commercial banking intermediation.

(b) Comparison & Bangladesh Impact:
• CBDC is legal tender backed 1:1 by the Central Bank; Crypto is decentralized, volatile, non-legal tender; MFS is a private commercial liability.
• 2 Benefits: Slashes cash-printing cost & enables instant 24×7 financial inclusion / programmable G2P aid.
• 2 Risks: Commercial bank deposit disintermediation during crises + concentrated cybersecurity/privacy vs. AML/CFT trade-off.`,
      },
      {
        id: 'm200_q15',
        number: 'Q15',
        section: 'ict',
        domainTag: 'Domains #16 & #17: Data Centre, Cloud & Virtualization',
        marks: 10,
        title: '"0-Bit Data Loss" Banking DRP, Tier IV / PUE & Docker vs. Virtual Machine',
        prompt:
          '(a) How can a 24×7×365 online bank achieve "0-bit data loss" (RPO = 0) and minimal downtime (RTO ≈ 0)? Mention Synchronous Replication, Tier IV, PUE & BCDR testing. (6)\n(b) Differentiate Docker Containers vs. Virtual Machines and state the role of Kubernetes. (4)',
        rubric: 'Sync replication (RPO=0), WAL/PITR, Tier IV 99.995%, PUE formula, BCDR drills (6) + Kernel/startup/isolation + K8s (4).',
        modelAnswer: `(a) 0-Bit Data Loss & Data Centre Resilience:
• Synchronous Primary–DR Replication (Active-Active / Max Protection): Transactions commit only after writing to both Primary and DR sites (RPO = 0!). Combine with WAL/PITR, GSLB automated failover (near-zero RTO), and immutable air-gapped 3-2-1 backups against ransomware.
• Tier IV Data Centre: Fault-tolerant 2N+1 independent power/cooling paths (99.995% uptime), Hot/Cold aisle cooling, PUE = Total Facility Energy / IT Equipment Energy (target ~1.2–1.4). Regular BIA & tabletop/live DR failover drills validate BCDR.

(b) Docker vs. VM & Kubernetes:
• Containers share the host OS kernel (MB images, second-level startup, OS namespaces/cgroups); VMs boot a full guest OS via Type-1/2 hypervisor (GB size, stronger hardware isolation). Kubernetes (K8s) orchestrates container Pods for auto-scaling, self-healing, and rolling deployments.`,
      },
    ],
  },
  {
    key: 'focus',
    title: 'Part 2 — Focus Writing in English (10 Marks)',
    totalMarks: 10,
    recommendedMinutes: 8,
    instructions: 'Write 160–190 crisp, analytical words in 3 tight paragraphs. Stop strictly at 8 minutes!',
    questions: [
      {
        id: 'm200_q16',
        number: 'Q16',
        section: 'focus',
        domainTag: 'English Focus Writing',
        marks: 10,
        title: 'Focus Essay: CBDC & Digital Resilience in Bangladesh’s Financial System',
        prompt:
          'Write a concise analytical essay (160–200 words) on:\n"Cybersecurity and Digital Trust: Prerequisites for Central Bank Digital Currency (CBDC) in Bangladesh"',
        rubric: 'Sharp thesis (2) + Concrete BB/payment/cyber points (5) + Actionable way forward & clean grammar (3).',
        modelAnswer: `As Bangladesh accelerates toward a cashless ecosystem powered by BD-RTGS, NPSB, Binimoy, and Bangla QR, exploring a Central Bank Digital Currency (CBDC) represents a logical next frontier. A sovereign Digital Taka can lower cash-printing costs, streamline G2P disbursements, and expand real-time financial inclusion.

Yet digital currency succeeds only when citizens trust its security and availability. Operating a national retail ledger creates a high-value target for ransomware, DDoS disruptions, and sophisticated account takeovers. Therefore, CBDC readiness demands rock-solid technical prerequisites: a two-tier architecture preserving commercial bank KYC controls, Zero Trust cybersecurity, Hardware Security Modules (HSMs), synchronous multi-site Tier-IV data centers ensuring zero-bit data loss, and 24×7 SOC monitoring aligned with ISO/IEC 27001.

Equally critical is clear legal governance that balances user privacy with AML/CFT compliance. By launching through phased regulatory sandboxes backed by resilient cyber defenses, Bangladesh Bank can convert Digital Taka from an ambitious vision into a trusted pillar of national financial stability.`,
      },
    ],
  },
  {
    key: 'translation',
    title: 'Part 3 — Bangla to English Translation (10 Marks)',
    totalMarks: 10,
    recommendedMinutes: 6,
    instructions: 'Translate accurately into natural, formal English within 6 minutes.',
    questions: [
      {
        id: 'm200_q17',
        number: 'Q17',
        section: 'translation',
        domainTag: 'Bangla → English',
        marks: 10,
        title: 'Central Banking, Fintech & Cybersecurity Passage',
        prompt:
          'Translate the following passage into English:\n"আধুনিক ব্যাংকিং ব্যবস্থায় তথ্যপ্রযুক্তি কেবল সহায়ক উপকরণ নয়, বরং এটি সম্পূর্ণ আর্থিক অবকাঠামোর প্রাণকেন্দ্র। দ্রুত ও নিরাপদ লেনদেন নিশ্চিত করতে কেন্দ্রীয় ব্যাংক নিরবচ্ছিন্ন পেমেন্ট সিস্টেম এবং কঠোর সাইবার নিরাপত্তা নীতিমালা বাস্তবায়ন করছে। তবে টেকসই ডিজিটাল রূপান্তরের জন্য দক্ষ আইসিটি জনবল ও আধুনিক ডেটা সেন্টার ব্যবস্থাপনা অপরিহার্য।"',
        rubric: 'Faithful meaning & banking terminology (6) + Natural English syntax & tense accuracy (4).',
        modelAnswer: `"In the modern banking system, information technology is no longer merely a supporting tool; rather, it is the very core of the entire financial infrastructure. To ensure fast and secure transactions, the central bank is implementing uninterrupted payment systems and stringent cybersecurity policies. However, skilled ICT human resources and modern data-center management are indispensable for sustainable digital transformation."`,
      },
    ],
  },
  {
    key: 'statistics',
    title: 'Part 4 — Fundamentals of Statistics (10 Marks)',
    totalMarks: 10,
    recommendedMinutes: 7,
    instructions: 'Show formula, compact calculation steps, and boxed final value.',
    questions: [
      {
        id: 'm200_q18',
        number: 'Q18',
        section: 'statistics',
        domainTag: 'Statistics: Dispersion & CV',
        marks: 5,
        title: 'Mean, Population Variance, Standard Deviation & Coefficient of Variation',
        prompt: 'Five daily API latency readings (in ms) are: 10, 12, 14, 16, 18. Calculate the Arithmetic Mean, Population Variance (σ²), Population Standard Deviation (σ), and Coefficient of Variation (CV).',
        rubric: 'Mean=14 (1) + σ²=8 (1.5) + σ≈2.83 (1.5) + CV≈20.20% (1).',
        modelAnswer: `• Mean (x̄) = (10 + 12 + 14 + 16 + 18) / 5 = 70 / 5 = 14 ms.
• Squared deviations Σ(x - x̄)² = (-4)² + (-2)² + 0² + 2² + 4² = 16 + 4 + 0 + 4 + 16 = 40.
• Population Variance (σ²) = 40 / 5 = 8 ms².
• Population SD (σ) = √8 ≈ 2.83 ms.
• Coefficient of Variation (CV) = (σ / x̄) × 100% = (2.83 / 14) × 100% ≈ 20.20%.`,
      },
      {
        id: 'm200_q19',
        number: 'Q19',
        section: 'statistics',
        domainTag: 'Statistics: Bayes & Hypothesis Errors',
        marks: 5,
        title: 'Bayes’ Theorem (Bank Fraud Alert) & Type I vs. Type II Error',
        prompt: '(a) 1% of bank transactions are fraudulent. A model detects 95% of true frauds and falsely flags 5% of genuine transactions. Find the probability that a flagged transaction is genuinely fraudulent. (3.5)\n(b) Define Type I Error and Type II Error in Hypothesis Testing. (1.5)',
        rubric: 'P(A)=0.059 & Bayes P(F|A)=95/590≈16.1% (3.5) + Exact α/β error definitions (1.5).',
        modelAnswer: `(a) Let F = Fraud, A = Flagged Alert:
P(A) = P(A|F)P(F) + P(A|F')P(F') = (0.95)(0.01) + (0.05)(0.99) = 0.0095 + 0.0495 = 0.0590.
By Bayes’ Theorem: P(F|A) = 0.0095 / 0.0590 = 95 / 590 ≈ 16.10%.

(b) Hypothesis Testing Errors:
• Type I Error (α — False Positive): Rejecting a TRUE null hypothesis (H₀).
• Type II Error (β — False Negative): Failing to reject a FALSE null hypothesis (H₀).`,
      },
    ],
  },
  {
    key: 'math',
    title: 'Part 5 — General Math Problems (4 Questions × 5 = 20 Marks)',
    totalMarks: 20,
    recommendedMinutes: 14,
    instructions: 'Show clear step-by-step equations (~3.5 minutes per problem).',
    questions: [
      {
        id: 'm200_q20',
        number: 'Q20',
        section: 'math',
        domainTag: 'General Math: Set Theory',
        marks: 5,
        title: 'Set Theory Determination (Past Bank Written Favorite)',
        prompt: 'Find sets X and Y if X ∪ Y = {1, 2, 3, 5, 6, 8, 9, 10}, X ∩ Y = {1, 5}, and Y - X = {2, 6, 9, 10}.',
        rubric: 'Correct Y = {1,2,5,6,9,10} (2.5) + Correct X = {1,3,5,8} (2.5).',
        modelAnswer: `• Y = (X ∩ Y) ∪ (Y - X) = {1, 5} ∪ {2, 6, 9, 10} = {1, 2, 5, 6, 9, 10}.
• Elements only in X = (X ∪ Y) - Y = {3, 8}.
• X = (X ∩ Y) ∪ {3, 8} = {1, 3, 5, 8}.`,
      },
      {
        id: 'm200_q21',
        number: 'Q21',
        section: 'math',
        domainTag: 'General Math: Interest',
        marks: 5,
        title: 'Compound vs. Simple Interest (2-Year Difference)',
        prompt: 'At 8% per annum compounded annually, the compound interest on a deposit for 2 years exceeds the simple interest by Tk. 192. Find the principal deposited.',
        rubric: 'Correct formula/expansion (2.5) + Exact Principal = Tk. 30,000 (2.5).',
        modelAnswer: `For 2 years: CI - SI = P × (r / 100)²
192 = P × (8 / 100)² = P × (64 / 10,000)
P = (192 × 10,000) / 64 = 3 × 10,000 = Tk. 30,000.`,
      },
      {
        id: 'm200_q22',
        number: 'Q22',
        section: 'math',
        domainTag: 'General Math: Profit & Discount',
        marks: 5,
        title: 'Marked Price & Discount Net Profit %',
        prompt: 'A merchant marks his goods 40% above the cost price and then allows a 15% discount on the marked price. Calculate his net profit percentage.',
        rubric: 'MP = 140 (1.5) + SP = 119 (2) + Profit = 19% (1.5).',
        modelAnswer: `Let CP = Tk. 100.
Marked Price (MP) = 100 + 40% of 100 = Tk. 140.
Discount = 15% of 140 = Tk. 21 → Selling Price (SP) = 140 - 21 = Tk. 119.
Net Profit % = ((119 - 100) / 100) × 100% = 19%.`,
      },
      {
        id: 'm200_q23',
        number: 'Q23',
        section: 'math',
        domainTag: 'General Math: Boats & Streams',
        marks: 5,
        title: 'Downstream / Upstream Speed in Still Water',
        prompt: 'A trawler travels 72 km downstream in 4 hours and 48 km upstream in 6 hours. Find the speed of the trawler in still water and the speed of the current.',
        rubric: 'D=18, U=8 (2) + Still water = 13 km/h (1.5) + Current = 5 km/h (1.5).',
        modelAnswer: `Downstream speed (D) = 72 / 4 = 18 km/h.
Upstream speed (U) = 48 / 6 = 8 km/h.
Speed in still water = (D + U) / 2 = (18 + 8) / 2 = 13 km/h.
Speed of current = (D - U) / 2 = (18 - 8) / 2 = 5 km/h.`,
      },
    ],
  },
];
