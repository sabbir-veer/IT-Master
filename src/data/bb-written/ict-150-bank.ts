export type IctDomainGroup =
  | 'cbdc_fintech_payment'
  | 'security_secure_prog'
  | 'bigdata_dc_cloud'
  | 'dbms_sql'
  | 'prog_dsa_se'
  | 'net_os_digital';

export interface IctWrittenItem {
  id: string;
  domainNumbers: string;
  group: IctDomainGroup;
  title: string;
  badge: string;
  prompt: string;
  answer: string;
  timeHint: string;
}

export const ICT_GROUPS: { key: IctDomainGroup | 'all'; label: string }[] = [
  { key: 'all', label: 'All 17 Syllabus Domains' },
  { key: 'cbdc_fintech_payment', label: 'CBDC, Fintech & Payments (#11, #12, #15)' },
  { key: 'security_secure_prog', label: 'Secure Prog., Cyber & Data Sec (#7, #8, #14)' },
  { key: 'bigdata_dc_cloud', label: 'Big Data, Data Centre, Cloud & AI (#10, #13, #16, #17)' },
  { key: 'dbms_sql', label: 'DBMS & SQL (#5)' },
  { key: 'prog_dsa_se', label: 'DSA, Programming, OOP, SE & Web (#1, #3, #4, #6)' },
  { key: 'net_os_digital', label: 'Digital Logic, Networks & OS (#2, #9)' },
];

export const ICT_150_BANK: IctWrittenItem[] = [
  // =========================================================================
  // GROUP 1: CBDC, FINTECH & PAYMENT SYSTEMS (#11, #12, #15)
  // =========================================================================
  {
    id: 'ict_cbdc_1',
    domainNumbers: 'Domain #15',
    group: 'cbdc_fintech_payment',
    title: 'Central Bank Digital Currency (CBDC): Architecture, Types & Comparison',
    badge: 'NEW BB PRIORITY',
    timeHint: '5 mins',
    prompt: 'Define CBDC. Differentiate Retail vs. Wholesale CBDC, Account-based vs. Token-based CBDC, and compare CBDC vs. Cryptocurrency vs. MFS. Draw the Two-Tier CBDC architecture.',
    answer: `Definition: A CBDC is a digital form of a country’s fiat currency issued directly as a legal-tender liability of the Central Bank (e.g., Bangladesh Bank’s Digital Taka).

1. Retail vs. Wholesale CBDC:
• Retail CBDC: General-purpose digital cash for citizens & merchants (P2P, retail payments, financial inclusion).
• Wholesale CBDC: Restricted to financial institutions for interbank settlements, RTGS modernization, and cross-border liquidity.

2. Account-Based vs. Token-Based:
• Account-Based: Tied to verified digital identity (KYC) held in accounts; transfers update ledger balances (strong AML/CFT).
• Token-Based: Digital bearer instrument transferred via cryptographic validation (like cash; supports offline NFC/smartcard transactions).

3. Two-Tier (Intermediated) CBDC Architecture (Preferred by Central Banks):
  [Central Bank (Bangladesh Bank)] --Issues/Mints CBDC & runs Core Ledger-->
  [Commercial Banks / PSPs (Tier 2)] --Handle KYC, Wallets & Customer Support-->
  [Citizens & Merchants]
  (Avoids disintermediating commercial banks and preserves credit creation.)

4. CBDC vs. Cryptocurrency vs. MFS:
Basis          | CBDC (Digital Taka)       | Cryptocurrency (BTC)    | MFS (bKash/Nagad)
---------------|---------------------------|-------------------------|------------------------
Issuer         | Central Bank (Sovereign)  | Decentralized / None    | Private bank/MFS entity
Legal Tender?  | Yes (1:1 backed fiat)     | No (highly volatile)    | Claim on commercial bank
Liability      | Central Bank liability    | No sovereign backing    | Commercial bank/trust
Offline Ready? | Can support offline token | Requires internet       | Needs mobile network

Benefits for Bangladesh: Lower cash-printing costs, instant 24×7 settlement, financial inclusion, programmable social safety-net disbursements, faster cross-border remittances.
Key Risks: Bank disintermediation (deposit flight during stress), cybersecurity/single-point resilience, balancing citizen privacy with AML/CFT compliance.`,
  },
  {
    id: 'ict_pay_1',
    domainNumbers: 'Domain #12',
    group: 'cbdc_fintech_payment',
    title: 'Bangladesh Bank Payment Systems Ecosystem & SWIFT / ISO 20022',
    badge: 'NEW BB PRIORITY',
    timeHint: '4 mins',
    prompt: 'Describe the major payment and settlement systems operated/supervised by Bangladesh Bank (BD-RTGS, BEFTN, NPSB, BACPS/BACH, Binimoy, Bangla QR) and explain SWIFT ISO 20022.',
    answer: `1. BD-RTGS (Bangladesh Real-Time Gross Settlement): Real-time, individual (gross), irrevocable settlement for high-value interbank & foreign-currency local transfers.
2. BACH (Bangladesh Automated Clearing House), consisting of:
   • BACPS (Bangladesh Automated Cheque Processing System): Electronic clearing of paper cheques via MICR data and scanned cheque images.
   • BEFTN (Bangladesh Electronic Funds Transfer Network): Batch-based paperless electronic credit/debit clearing (salaries, dividends, utility bills).
3. NPSB (National Payment Switch Bangladesh): Interoperable electronic switch linking local banks for ATM withdrawals, POS card payments, and instant Internet Banking Fund Transfers (IBFT).
4. Binimoy (IDTP — Interoperable Digital Transaction Platform): Enables instant interoperable transfers across Banks, MFS providers, and Payment Service Providers (PSPs).
5. Bangla QR: National EMVCo-compliant interoperable QR standard allowing customers of any bank/MFS app to pay at one merchant QR.
6. SWIFT & ISO 20022: Global interbank financial messaging network (8 or 11-char BIC codes, e.g., BBHOBDDHXXX) transitioning from legacy MT messages to rich, structured XML-based ISO 20022 messages for better AML screening and interoperability.
7. Card Security Compliance: PCI-DSS governs cardholder data storage/transmission; Hardware Security Modules (HSMs) protect ATM PIN blocks and cryptographic signing keys.`,
  },
  {
    id: 'ict_fintech_1',
    domainNumbers: 'Domain #11',
    group: 'cbdc_fintech_payment',
    title: 'Fintech, Open Banking, RegTech/SupTech & Traditional vs. Digital Banking',
    badge: 'PAST PAPER + NEW',
    timeHint: '4 mins',
    prompt: 'Compare Traditional (Online) Banking vs. Digital Banking (SO IT Oct 2023). Explain Open Banking APIs, RegTech, and SupTech.',
    answer: `1. Traditional Online Banking vs. Digital Banking (SO IT Oct 2023):
Basis            | Traditional Online Banking       | Digital Banking (Fintech-Driven)
-----------------|----------------------------------|----------------------------------------
Core Focus       | Digitizes basic teller actions   | End-to-end paperless digital lifecycle
Architecture     | Legacy monolithic CBS wrapper    | API-first, Cloud-native, Microservices
Onboarding       | Requires branch visit & paper    | Instant e-KYC (NID + biometric selfie)
Personalization  | Static menus & generic products  | AI/Big Data real-time credit & insights
Ecosystem        | Closed bank-only silo            | Open Banking APIs, MFS & fintech links

2. Key Fintech Pillars:
• Open Banking: Secure, customer-consented sharing of banking data & payment initiation via standardized REST APIs (OAuth 2.0 / OIDC / FAPI).
• RegTech (Regulatory Technology): Tools used by commercial banks to automate KYC/e-KYC, AML transaction monitoring, and compliance reporting.
• SupTech (Supervisory Technology): Tools used by Central Banks (like Bangladesh Bank) using AI/Big Data for real-time systemic risk surveillance and automated off-site bank supervision.`,
  },

  // =========================================================================
  // GROUP 2: SECURE PROGRAMMING, CYBERSECURITY & DATA SECURITY (#7, #8, #14)
  // =========================================================================
  {
    id: 'ict_secprog_1',
    domainNumbers: 'Domain #7',
    group: 'security_secure_prog',
    title: 'Secure Programming: Top 5 Code Vulnerabilities & Concrete Secure Fixes',
    badge: 'NEW BB PRIORITY',
    timeHint: '5 mins',
    prompt: 'Explain Secure Programming principles and show concrete secure fixes for SQL Injection, XSS, CSRF, Buffer Overflow, and Insecure Password Storage.',
    answer: `Core Principles: Validate all input (allow-listing), Principle of Least Privilege, Fail Securely, Defense in Depth, Never hardcode secrets.

1. SQL Injection (SQLi):
   • Vulnerable: query = "SELECT * FROM users WHERE id = '" + input + "'";
   • Fix (Parameterized Query): cursor.execute("SELECT * FROM users WHERE id = %s", (input,))

2. Cross-Site Scripting (XSS):
   • Vulnerable: innerHTML = userComment;
   • Fix: Context-aware output encoding (textContent / HTML escape <, >, &, "), strict Content-Security-Policy (CSP), and HttpOnly + Secure cookies.

3. Cross-Site Request Forgery (CSRF):
   • Fix: Unpredictable per-session Anti-CSRF synchronizer token validated server-side + SameSite=Strict/Lax cookie flag.

4. C/C++ Buffer Overflow (Memory Safety):
   • Vulnerable: gets(buf); strcpy(dest, src);
   • Fix: Bounded functions fgets(buf, sizeof(buf), stdin); strncpy()/snprintf(), bounds checking, ASLR & DEP/NX stack protection.

5. Password Storage:
   • Vulnerable: Plaintext, MD5, or unsalted SHA-1.
   • Fix: Unique cryptographic per-user salt + slow adaptive password hashing (Argon2id or bcrypt).`,
  },
  {
    id: 'ict_cyber_1',
    domainNumbers: 'Domain #8',
    group: 'security_secure_prog',
    title: 'Banking Cyber Threats, Digital Signature Flow & Zero-Trust Defense',
    badge: 'PAST PAPER 100%',
    timeHint: '5 mins',
    prompt: 'If you host a banking/microfinance application in your data center, what cyber threats must you mitigate (SO IT May 24)? Draw the Public-Key Digital Signature & Hash diagram (SO IT Oct 23).',
    answer: `1. Top Banking Application Cyber Threats (SO IT May 2024 Q18):
• Malware & Ransomware: Encrypts databases/endpoints; mitigate with EDR, offline immutable 3-2-1 backups, network segmentation.
• DDoS Attacks: Floods public banking portals; mitigate with Anycast CDN scrubbing, rate limiting (HTTP 429), upstream ISP filtering.
• Phishing & Social Engineering: Steals staff/customer credentials; mitigate with awareness training, SPF/DKIM/DMARC, FIDO2 MFA.
• Corporate Account Takeover (CATO) & ATM Cash-Out: Unauthorized wire/ATM withdrawals; mitigate with Maker-Checker dual control, velocity limits, SIEM anomaly alerts, HSM PIN controls.
• Web Attacks (SQLi/XSS/CSRF/SSRF): Mitigate via Secure Coding + WAF + IPS.

2. Digital Signature with Hash Function Diagram (SO IT Oct 2023):
  Sender:   [Plaintext M] --SHA-256--> [Digest H] --Encrypt(Sender Private Key)--> [Signature S]
            Transmits (M + S) [or encrypts payload with Receiver Public Key / TLS for confidentiality]
  Receiver: Computes H1 = SHA-256(M) AND decrypts S with (Sender Public Key) -> H2.
            If H1 == H2 -> Guarantees Integrity, Authenticity & Non-repudiation!`,
  },
  {
    id: 'ict_datasec_1',
    domainNumbers: 'Domain #14',
    group: 'security_secure_prog',
    title: 'Data Security & "0-Bit Data Loss" Architecture for a 24×7×365 Online Bank',
    badge: 'PAST PAPER GOLD',
    timeHint: '5 mins',
    prompt: 'To achieve "0-bit data loss" for 24×7×365 online banking operations, what architecture and Data Security controls must a bank employ (SO IT Oct 2023)?',
    answer: `1. Achieving RPO = 0 ("0-Bit Data Loss") & 24×7×365 Availability:
• Synchronous Multi-Site Database Replication: Active-Active or Synchronous Primary-Standby (e.g., Oracle Data Guard Maximum Protection / PostgreSQL sync commit) so every COMMIT writes to both Primary DC and DR DC before acknowledging the client (RPO = 0!).
• Write-Ahead Logging (WAL) + Point-in-Time Recovery (PITR) + Continuous Archiving.
• Redundant Storage & Power: RAID 10/6 SAN arrays, dual-path SAN fabrics, Tier-IV (2N+1) power/UPS/generators, dual-ISP BGP links, Global Server Load Balancing (GSLB) for automated failover (near-zero RTO).
• Immutable Offline Air-Gapped Backups (3-2-1-1-0 rule) to defeat ransomware.

2. Data Security Controls Across All 3 Data States:
• Data at Rest: AES-256 Transparent Data Encryption (TDE) + HSM-managed keys (FIPS 140-3).
• Data in Transit: TLS 1.3 (HTTPS) with Perfect Forward Secrecy (ECDHE) & IPSec VPN tunnels.
• Data in Use: Confidential computing / RBAC / Memory protection.
• Enterprise Controls: Data Loss Prevention (DLP), Data Masking & Tokenization (for PCI-DSS card data), Maker-Checker, Database Activity Monitoring (DAM), SIEM & ISO/IEC 27001 compliance.`,
  },

  // =========================================================================
  // GROUP 3: BIG DATA, DATA CENTRE, CLOUD & EMERGING TECH (#10, #13, #16, #17)
  // =========================================================================
  {
    id: 'ict_bigdata_1',
    domainNumbers: 'Domain #13',
    group: 'bigdata_dc_cloud',
    title: 'Big Data (5 Vs), Hadoop vs. Spark, Data Lake vs. Data Warehouse vs. Data Mining',
    badge: 'PAST PAPER + NEW',
    timeHint: '5 mins',
    prompt: 'Explain the 5 Vs of Big Data, Hadoop vs. Apache Spark, and differentiate Database, Data Warehouse, Data Lake, and Data Mining (SO IT Oct 2023).',
    answer: `1. Five Vs of Big Data:
• Volume (petabytes of bank transactions/logs), Velocity (real-time streaming fraud detection via Apache Kafka), Variety (structured SQL, semi-structured JSON, unstructured docs/images), Veracity (data quality/trust), Value (actionable business insights).

2. Hadoop (HDFS + MapReduce) vs. Apache Spark:
• Hadoop MapReduce processes massive batch datasets by reading/writing intermediate results to disk (HDFS) — fault-tolerant & cheap, but slower for iterative jobs.
• Apache Spark executes in-memory DAG processing (up to 10–100× faster than MapReduce), supporting Batch, Real-time Streaming, SQL, and MLlib.

3. Database (OLTP) vs. Data Warehouse (OLAP) vs. Data Lake vs. Data Mining:
System          | Data Type & Schema       | Primary Role & Example
----------------|--------------------------|------------------------------------------------
Database (OLTP) | Structured, normalized   | Day-to-day live CRUD (Core Banking accounts)
Data Warehouse  | Structured, schema-on-write (ETL) | Historical BI & regulatory reporting
Data Lake       | Raw structured + unstructured (ELT) | Store huge raw data cheaply for ML/analytics
Data Mining     | Analytical process       | Extracts hidden patterns (fraud/churn detection)`,
  },
  {
    id: 'ict_dc_1',
    domainNumbers: 'Domain #16',
    group: 'bigdata_dc_cloud',
    title: 'Data Centre Design, Uptime Tiers I–IV, PUE & 7-Step IT DRP / BCDR Plan',
    badge: 'PAST PAPER 75%',
    timeHint: '5 mins',
    prompt: 'Describe your approach to IT Disaster Recovery Planning (DRP) & Business Continuity (BCDR) for an office data center (SO IT May 2024 Q19). Explain Uptime Tiers I–IV & PUE.',
    answer: `1. 7-Step IT BCDR / DRP Approach (SO IT May 2024 Q19):
  (i) Form DR governance team (Executive Sponsor, IT Ops, Security, Compliance).
  (ii) Inventory all critical physical & IT assets (servers, CBS, payment switches, networks).
  (iii) Conduct Business Impact Analysis (BIA) & Risk Assessment to rank mission-critical services.
  (iv) Define strict RPO (max tolerable data loss) and RTO (max tolerable downtime) per tier.
  (v) Establish alternate DR site (Hot Site for Tier-1 CBS/RTGS; Warm/Cloud DR for Tier-2) & backup strategy (Full + Incremental/Differential + immutable offsite copy).
  (vi) Document step-by-step failover/failback runbooks & stakeholder communication tree.
  (vii) Conduct regular tabletop walkthroughs and live failover drills; update after every change.

2. Uptime Institute Data Centre Tiers & Core Metrics:
• Tier I (99.671%): Single path, non-redundant.
• Tier II (99.741%): Redundant components (N+1).
• Tier III (99.982%): Concurrently maintainable (dual power/cooling, 1 active).
• Tier IV (99.995%): Fault-tolerant (2N / 2N+1 independent active paths — e.g., Kaliakoir National Tier-IV DC).
• PUE (Power Usage Effectiveness) = Total Facility Energy / IT Equipment Energy (ideal approaches 1.0; efficient DC ≈ 1.2–1.4).
• Cooling & Safety: Hot Aisle / Cold Aisle containment, precision HVAC, clean-agent fire suppression (FM-200 / Novec 1230), biometric + mantrap + CCTV physical security.`,
  },
  {
    id: 'ict_cloud_1',
    domainNumbers: 'Domain #17',
    group: 'bigdata_dc_cloud',
    title: 'Cloud Models, Shared Responsibility, Hypervisors, Docker vs. VM & Kubernetes',
    badge: 'S-TIER 2026',
    timeHint: '4 mins',
    prompt: 'Compare IaaS/PaaS/SaaS, Type 1 vs. Type 2 Hypervisors, and Docker Containers vs. Virtual Machines. Discuss banking cloud considerations.',
    answer: `1. Cloud Service Models (What Customer Manages):
• IaaS (AWS EC2, Azure VM): Customer manages OS, middleware, runtime, apps, data; provider manages hardware & hypervisor.
• PaaS (App Engine, Managed DB): Customer manages apps & data; provider manages OS, patching & scaling.
• SaaS (Microsoft 365, CRM): Customer manages users & data configuration only.
• Shared Responsibility: Provider secures "OF the cloud" (physical DC, hypervisor); Bank secures "IN the cloud" (IAM, encryption keys, data, app code, OS patching in IaaS).

2. Virtualization & Containers:
• Type 1 (Bare-Metal) Hypervisor runs directly on hardware (ESXi, KVM, Hyper-V) — high performance for data centers. Type 2 (Hosted) runs atop a host OS (VirtualBox, VMware Workstation).
• Docker Container vs. VM: Containers share the host OS kernel (isolated via Linux namespaces/cgroups — MB size, instant startup, Docker volumes for persistent data); VMs boot full guest OSes (GB size, stronger hardware isolation). Kubernetes (K8s) orchestrates container Pods (auto-scaling, self-healing, rolling updates).
• Banking Cloud Concerns: Data Residency/Sovereignty (storing citizen financial data in-country), Vendor Lock-in (mitigated via Hybrid/Multi-cloud + Kubernetes), Regulatory Audit Rights.`,
  },
  {
    id: 'ict_emg_1',
    domainNumbers: 'Domain #10',
    group: 'bigdata_dc_cloud',
    title: 'Emerging Tech: Supervised/Unsupervised/RL, Transformer/RAG/MCP & Blockchain',
    badge: 'PAST PAPER + DEC 11',
    timeHint: '5 mins',
    prompt: 'Compare Supervised, Unsupervised, and Reinforcement Learning (SO IT May 24 Q24). Explain Blockchain in banking (SO IT Oct 23) and Modern LLM/RAG/MCP.',
    answer: `1. Machine Learning Paradigms (SO IT May 2024 Q24):
Criteria    | Supervised               | Unsupervised               | Reinforcement (RL)
------------|--------------------------|----------------------------|----------------------------
Input Data  | Labeled (X, y)           | Unlabeled (X only)         | Dynamic environment states
Goal        | Predict class / value    | Discover clusters/patterns | Maximize cumulative reward
Algorithms  | Linear/Logistic, Tree, RF, SVM, KNN, Naive Bayes | K-Means, Hierarchical, DBSCAN, PCA, Apriori | Q-Learning, SARSA, DQN, PPO
Bank Use    | Phishing/Fraud detection | Customer segmentation      | Algorithmic risk/trading

2. Blockchain in Banking (SO IT Oct 2023):
• Distributed append-only ledger chained via cryptographic hashes (PrevHash + Data + Nonce → SHA-256) validated by P2P consensus.
• 5 Business Benefits: Immutability/tamper-resistance, faster cross-border settlement, reduced intermediary cost, transparent audit trail, automated Smart Contracts (trade finance L/Cs).

3. Modern GenAI & IoT (Heavily Tested on Dec 11 Preli!):
• Transformer: Self-attention architecture powering GPT/LLMs. Hallucination = confident false output; Temperature 0.0 = deterministic; RAG grounds LLMs via Vector DBs (Pinecone); MCP (Model Context Protocol) connects LLMs to tools via JSON-RPC 2.0.`,
  },

  // =========================================================================
  // GROUP 4: DBMS & SQL (#5)
  // =========================================================================
  {
    id: 'ict_dbms_1',
    domainNumbers: 'Domain #5',
    group: 'dbms_sql',
    title: 'SQL JOIN Output Tracing (INNER, LEFT, RIGHT, FULL OUTER) + Weighted CGPA Query',
    badge: 'PAST PAPER 100%',
    timeHint: '5 mins',
    prompt: 'Given Customers(1 Rahim, 2 Karim, 3 Belal, 4 Rony, 5 Helal) and Orders(order_id 1:200:cid 10, 2:500:cid 3, 3:300:cid 6, 4:800:cid 5, 5:150:cid 8), show INNER, LEFT, RIGHT, FULL JOIN results (SO IT May 24 Q20) + Weighted CGPA SQL (SO IT Oct 23).',
    answer: `1. JOIN Result Summary (Matching customer_id values are ONLY 3 [Belal] and 5 [Helal]):
• INNER JOIN (2 rows): (3, Belal, 2, 500) and (5, Helal, 4, 800).
• LEFT JOIN Customers→Orders (5 rows): Matches for 3 & 5 PLUS (1, Rahim, NULL, NULL), (2, Karim, NULL, NULL), (4, Rony, NULL, NULL).
• RIGHT JOIN Customers→Orders (5 rows): Matches for 3 & 5 PLUS (NULL, NULL, 1, 200), (NULL, NULL, 3, 300), (NULL, NULL, 5, 150).
• FULL OUTER JOIN (8 rows): All 2 matches + 3 unmatched Customers + 3 unmatched Orders.

2. Weighted CGPA Batch Processing SQL (SO IT Oct 2023):
INSERT INTO Grade (student_id, semester, cgpa)
SELECT student_id, semester,
       SUM(credit_hours * grade_points) / SUM(credit_hours) AS cgpa
FROM Result
GROUP BY student_id, semester;

3. Classic BB AD ICT 2025 Subqueries:
• 2nd Highest Distinct Salary:
  SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);
• Departments with >5 Employees & Avg Salary > 50,000:
  SELECT dept_id, COUNT(*), AVG(salary) FROM Employee GROUP BY dept_id HAVING COUNT(*) > 5 AND AVG(salary) > 50000;`,
  },
  {
    id: 'ict_dbms_2',
    domainNumbers: 'Domain #5',
    group: 'dbms_sql',
    title: '"Does Indexing Always Make Applications Faster?" + Normalization (1NF→BCNF) & ACID',
    badge: 'PAST PAPER 88%',
    timeHint: '4 mins',
    prompt: 'Explain Primary Key, Foreign Key & Index. Do you think database indexing always makes applications faster? (SO IT May 24 Q21). Summarize Normalization & Transactions.',
    answer: `1. Does Database Indexing ALWAYS Make Applications Faster? — NO!
• When Indexing Helps: Dramatically speeds up SELECT lookups, WHERE filters, JOIN keys, and ORDER BY using B+ Trees (O(log n) vs O(n) full table scan).
• When Indexing Hurts Performance:
  (1) Write Penalty: Every INSERT, UPDATE, and DELETE must also update every index on the table—slowing write-heavy OLTP apps.
  (2) Storage & Memory Overhead: Indexes consume extra disk space and RAM buffer pool.
  (3) Small Tables / Low Cardinality: Scanning a tiny table or boolean column directly can be faster than traversing an index.

2. Normalization Ladder (Write Cleanly!):
• 1NF: Atomic (indivisible) values, no repeating groups.
• 2NF: In 1NF + no Partial Dependency (non-key attribute depending on part of composite PK).
• 3NF: In 2NF + no Transitive Dependency (PK → A → B).
• BCNF: Every determinant X in non-trivial FD (X → Y) is a Super Key.
• 4NF: Eliminates non-trivial Multivalued Dependencies (MVDs).

3. Concurrency & Recovery: ACID (Atomicity, Consistency, Isolation, Durability); Two-Phase Locking (Growing & Shrinking phases); Conflict Serializability ↔ Acyclic Precedence Graph; WAL (Write-Ahead Logging).`,
  },

  // =========================================================================
  // GROUP 5: DSA, PROGRAMMING, OOP, SE & WEB (#1, #3, #4, #6)
  // =========================================================================
  {
    id: 'ict_prog_1',
    domainNumbers: 'Domain #4',
    group: 'prog_dsa_se',
    title: 'Past-Paper C/C++ Coding Pack: Matrix Multiplication, Row/Col Sum, Prime 1..n & Fib DP',
    badge: 'PAST PAPER 100%',
    timeHint: '6 mins',
    prompt: 'Write concise C/C++ solutions for: (1) Matrix Multiplication C = A×B + Max element (SO IT Oct 23), (2) Primes 1..n (SO IT May 24), (3) Recursive vs. DP Fibonacci (BB AD ICT 2025).',
    answer: `// 1. Matrix Multiplication C[m][p] = A[m][n] * B[n][p] + Max Value (O(m*n*p))
int maxVal = INT_MIN;
for (int i = 0; i < m; i++) {
    for (int j = 0; j < p; j++) {
        C[i][j] = 0;
        for (int k = 0; k < n; k++) C[i][j] += A[i][k] * B[k][j];
        if (C[i][j] > maxVal) maxVal = C[i][j];
    }
}

// 2. Print Prime Numbers from 1 to n (O(n * sqrt(n)))
for (int num = 2; num <= n; num++) {
    bool prime = true;
    for (int i = 2; i * i <= num; i++)
        if (num % i == 0) { prime = false; break; }
    if (prime) printf("%d ", num);
}

// 3. Fibonacci: Naive Recursion is O(2^n); Iterative/DP is O(n) Time, O(1) Space
long long fibDP(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) { c = a + b; a = b; b = c; }
    return b;
}`,
  },
  {
    id: 'ict_dsa_1',
    domainNumbers: 'Domain #1 & #2',
    group: 'prog_dsa_se',
    title: 'Infix → Postfix Conversion & Evaluation + BST, Graphs & Sorting Table',
    badge: 'PAST PAPER 88%',
    timeHint: '4 mins',
    prompt: 'Convert P = 12 / (7 - 3) + 2 to postfix and evaluate it (Officer IT Oct 24 Q3). Summarize Graph algorithms & Sorting Complexities.',
    answer: `1. Infix → Postfix & Evaluation (Officer IT Oct 2024 Q3):
• Precedence: () > ^ > * / > + -
• Infix: 12 / (7 - 3) + 2  →  12 / (7 3 -) + 2  →  (12 7 3 - /) + 2  →  Postfix: 12 7 3 - / 2 +
• Stack Evaluation:
  Push 12, 7, 3 → '-' pops 3, 7 → push 4 → '/' pops 4, 12 → push 3 → push 2 → '+' pops 2, 3 → Result = 5.

2. Key Algorithms Anchor:
• BFS (Queue, O(V+E)): Unweighted shortest path. DFS (Stack, O(V+E)): Cycle detection (Back Edge), Topological Sort, Tarjan SCC.
• Dijkstra: Non-negative single-source shortest path (Min-Heap). Bellman-Ford: Handles negative weights. Kruskal & Prim: MST.
• Sorting: Merge Sort = guaranteed O(n log n) worst-case, Stable, O(n) space. Quick Sort = O(n log n) avg, O(n²) worst, In-place. Heap Sort = O(n log n) worst, O(1) space, Unstable.`,
  },
  {
    id: 'ict_se_web_1',
    domainNumbers: 'Domain #3, #4 & #6',
    group: 'prog_dsa_se',
    title: 'SE Design Cases (Use-Case, Circle Class, Agile vs. Waterfall) & Client-Server / REST',
    badge: 'PAST PAPER 88%',
    timeHint: '5 mins',
    prompt: 'Answer: (1) Fast-deploy Agile vs Waterfall case (SO IT May 24 Q23), (2) Buy-Product Use-Case & Circle Class design (Officer IT Oct 24 Q8–9), (3) 3-Tier Client-Server & REST API principles.',
    answer: `1. Fast-Deploy Scenario (SO IT May 2024 Q23):
• Choose Agile / Incremental Model over Waterfall because Waterfall requires completing every rigid phase before deployment, whereas Agile delivers working increments rapidly in short Sprints with continuous stakeholder feedback.

2. Online Buy-Product Use-Case Diagram (Officer IT Oct 2024 Q8):
• Actors: [Customer], [Payment Gateway / Authorization System]
• Use Cases inside System Boundary: Browse Catalog, Select Items, Checkout, Enter Shipping Info, View Full Pricing, Submit Credit Card → <<include>> Authorize Payment → Confirm Sale & Send Confirmation Email.

3. Circle Class Design (Officer IT Oct 2024 Q9):
• Attributes (private): radius (double), centerX (double), centerY (double).
• Methods (public): Circle(r, x, y), getArea() [πr²], getPerimeter() [2πr], translate(dx, dy) [centerX += dx; centerY += dy].

4. Client-Server (3-Tier) & REST:
• Presentation Tier (Browser/Mobile) ↔ Application/API Tier (Stateless REST/Microservices) ↔ Data Tier (RDBMS/Cache).
• REST Constraints: Statelessness, Client-Server separation, Cacheable, Uniform Interface. Idempotent: GET, PUT, DELETE (POST is NOT idempotent). Auth: JWT (Header.Payload.Signature), CORS, HTTPS.`,
  },

  // =========================================================================
  // GROUP 6: DIGITAL LOGIC, NETWORKING & OPERATING SYSTEMS (#2, #9)
  // =========================================================================
  {
    id: 'ict_dig_1',
    domainNumbers: 'Domain #2',
    group: 'net_os_digital',
    title: 'Digital Logic: K-Map Minimization, NAND Implementation & 12-Bit DAC Resolution',
    badge: 'PAST PAPER 63%',
    timeHint: '4 mins',
    prompt: 'Minimize F(A,B,C) = Σm(0,2,4,5,6) using a K-Map and realize with NAND gates. Also calculate the resolution of a 12-bit DAC over 0–3.3V (Officer IT Oct 24 Q1).',
    answer: `1. 3-Variable K-Map: F(A, B, C) = Σm(0, 2, 4, 5, 6)
• Row A=0: m0(000)=1, m1(001)=0, m3(011)=0, m2(010)=1
• Row A=1: m4(100)=1, m5(101)=1, m7(111)=0, m6(110)=1
• Quad group {m0, m2, m4, m6} → C'
• Pair group {m4, m5} → A·B'
• Minimized SOP: F = C' + A·B'
• NAND-Only Realization (De Morgan): F = ((C')' · (A·B')')' = (C · (A·B')')' → 1 inverter (NAND) for B', 1 NAND for (A·B')', 1 final NAND taking C and (A·B')'.

2. 12-Bit DAC Resolution (Officer IT Oct 2024 Q1):
• Number of discrete steps = 2^12 = 4,096 (or 2^12 - 1 = 4,095 full-scale intervals).
• Resolution = Voltage Range / 2^n = 3.3 V / 4,096 = 0.00080566 V ≈ 0.806 mV.`,
  },
  {
    id: 'ict_net_os_1',
    domainNumbers: 'Domain #9',
    group: 'net_os_digital',
    title: 'Direct-Mapped Cache Total Bits (150,528), Single-Process Deadlock & Subnetting',
    badge: 'PAST PAPER GOLD',
    timeHint: '5 mins',
    prompt: 'Solve: (1) Total bits in a 16 KB Direct-Mapped Cache with 4-word blocks & 32-bit address (Officer IT Oct 24 Q6); (2) Can deadlock occur with only 1 process? (Q7); (3) Subnet 192.168.1.0/24 into 4 subnets (BB AD ICT 2025).',
    answer: `1. Direct-Mapped Cache Total Bits (Officer IT Oct 2024 Q6):
• Cache Data Size = 16 KB = 16,384 bytes; Block Size = 4 words × 4 bytes = 16 bytes (2^4 → 4 Offset bits).
• Number of Blocks = 16,384 / 16 = 1,024 blocks (2^10 → 10 Index bits).
• Tag Bits = 32 - 10 - 4 = 18 bits.
• Per block = Data (16×8 = 128 bits) + Tag (18 bits) + Valid (1 bit) = 147 bits.
• Total Cache Bits = 1,024 × 147 = 150,528 bits!

2. Can Deadlock Occur with ONLY a Single Process? (Officer IT Oct 2024 Q7):
• YES! A single process/thread causes self-deadlock if it acquires a non-reentrant mutex/lock and then attempts to acquire that exact same lock again before releasing it (e.g., inside a recursive function or signal handler). It blocks forever waiting on itself.
• Four Coffman Conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.

3. Subnet 192.168.1.0/24 into 4 Subnets (BB AD ICT 2025):
• Borrow 2 bits → /26 (255.255.255.192), block 64, 62 usable hosts each:
  .0 (.1–.62, bcast .63) | .64 (.65–.126, .127) | .128 (.129–.190, .191) | .192 (.193–.254, .255).`,
  },
];
