export type CheatCategory =
  | 'security_crypto'
  | 'ai_emerging'
  | 'dbms_sql'
  | 'networking'
  | 'os_linux_devops'
  | 'coding_oop_se';

export interface ComparisonTable {
  id: string;
  number: number;
  category: CheatCategory;
  title: string;
  leftHeader: string;
  rightHeader: string;
  rows: { criterion: string; left: string; right: string }[];
  examNote?: string;
}

export interface SqlTemplate {
  id: string;
  number: number;
  title: string;
  schema: string;
  query: string;
  tip: string;
}

export interface CodeTemplate {
  id: string;
  number: number;
  title: string;
  language: string;
  complexity: string;
  code: string;
  pythonNote: string;
}

export interface WorkedCase {
  id: string;
  number: number;
  category: CheatCategory;
  title: string;
  prompt: string;
  steps: string[];
  finalAnswer: string;
}

export const CHEAT_CATEGORIES: { key: CheatCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'All Categories' },
  { key: 'security_crypto', label: 'Security & Crypto' },
  { key: 'ai_emerging', label: 'AI/ML & Emerging Tech' },
  { key: 'dbms_sql', label: 'DBMS & SQL' },
  { key: 'networking', label: 'Networking' },
  { key: 'os_linux_devops', label: 'OS, Linux & DevOps' },
  { key: 'coding_oop_se', label: 'Coding, OOP & SE' },
];

export const COMPARISON_TABLES: ComparisonTable[] = [
  {
    id: 't1',
    number: 1,
    category: 'security_crypto',
    title: 'Symmetric vs. Asymmetric Cryptography (2019 Exact BHTPA Q!)',
    leftHeader: 'Symmetric Key',
    rightHeader: 'Asymmetric Key (Public-Key)',
    rows: [
      { criterion: 'Keys Used', left: 'Single shared secret key for encrypt & decrypt', right: 'Key pair: Public Key & Private Key' },
      { criterion: 'Speed', left: 'Very fast (suitable for bulk data)', right: 'Much slower (computationally heavy)' },
      { criterion: 'Typical Key Size', left: '128, 192, or 256 bits', right: '2048–4096 bits (RSA) or 256-bit (ECC)' },
      { criterion: 'Key Distribution', left: 'Hard — requires secure channel to share key', right: 'Easy — public key shared openly via PKI/CA' },
      { criterion: 'Security Services', left: 'Confidentiality only', right: 'Confidentiality, Authentication & Non-repudiation' },
      { criterion: 'Examples', left: 'AES, DES, 3DES, ChaCha20', right: 'RSA, ECC, Diffie-Hellman, DSA' },
    ],
  },
  {
    id: 't2',
    number: 2,
    category: 'security_crypto',
    title: 'IDS vs. IPS (Network Defense)',
    leftHeader: 'IDS (Intrusion Detection)',
    rightHeader: 'IPS (Intrusion Prevention)',
    rows: [
      { criterion: 'Mode', left: 'Passive — monitors copied traffic (SPAN/TAP)', right: 'Active — sits inline in traffic path' },
      { criterion: 'Response', left: 'Logs & alerts SOC / administrator', right: 'Drops packets, resets connections, blocks IPs' },
      { criterion: 'Latency / Risk', left: 'Zero latency; failure does not break network', right: 'Adds slight latency; false positives can block valid users' },
      { criterion: 'Best Role', left: 'Visibility, forensics, SIEM correlation', right: 'Real-time automated exploit blocking' },
    ],
  },
  {
    id: 't3',
    number: 3,
    category: 'security_crypto',
    title: 'Encryption vs. Hashing vs. Digital Signature',
    leftHeader: 'Encryption / Hashing',
    rightHeader: 'Digital Signature',
    rows: [
      { criterion: 'Reversibility', left: 'Encryption: Reversible with key; Hash: One-way irreversible', right: 'Verifiable using Sender’s Public Key' },
      { criterion: 'Primary Goal', left: 'Encryption: Confidentiality; Hash: Integrity', right: 'Authenticity, Integrity & Non-repudiation' },
      { criterion: 'Key Used', left: 'Encrypt with Receiver’s Public Key (or shared AES)', right: 'Sign hash with Sender’s PRIVATE Key' },
      { criterion: 'Examples', left: 'AES-256 (encrypt), SHA-256 / bcrypt (hash)', right: 'RSA-PSS, ECDSA, EdDSA' },
    ],
  },
  {
    id: 't4',
    number: 4,
    category: 'security_crypto',
    title: 'Authentication (AuthN) vs. Authorization (AuthZ)',
    leftHeader: 'Authentication (AuthN)',
    rightHeader: 'Authorization (AuthZ)',
    rows: [
      { criterion: 'Core Question', left: 'Who are you? (Verifies identity)', right: 'What are you allowed to do? (Verifies permissions)' },
      { criterion: 'Order', left: 'Happens FIRST', right: 'Happens AFTER Authentication succeeds' },
      { criterion: 'HTTP Failure Code', left: '401 Unauthorized', right: '403 Forbidden' },
      { criterion: 'Mechanisms', left: 'Password, 2FA/OTP, Biometrics, OAuth/OIDC, Kerberos', right: 'RBAC, ABAC, ACLs, IAM Policies' },
    ],
  },
  {
    id: 't5',
    number: 5,
    category: 'security_crypto',
    title: 'SQL Injection vs. XSS vs. CSRF (OWASP Top Traps)',
    leftHeader: 'SQL Injection (SQLi)',
    rightHeader: 'XSS & CSRF (Client-Side Web)',
    rows: [
      { criterion: 'Target', left: 'Backend database via unsanitized SQL input', right: 'XSS: Victim browser script; CSRF: Forged authenticated request' },
      { criterion: 'Trust Exploited', left: 'Server trusts user input inside SQL string', right: 'XSS: Browser trusts site; CSRF: Site trusts victim’s cookies' },
      { criterion: 'Primary Defense', left: 'Parameterized Queries / Prepared Statements', right: 'XSS: Output encoding + CSP; CSRF: Anti-CSRF token + SameSite cookie' },
    ],
  },
  {
    id: 't6',
    number: 6,
    category: 'ai_emerging',
    title: 'Supervised vs. Unsupervised Machine Learning (2019 Error Fixed!)',
    leftHeader: 'Supervised Learning',
    rightHeader: 'Unsupervised Learning',
    rows: [
      { criterion: 'Training Data', left: 'Labeled input-output pairs (X, y)', right: 'Unlabeled raw input data (X only)' },
      { criterion: 'Goal', left: 'Predict outcomes (Classification / Regression)', right: 'Discover hidden patterns (Clustering / Reduction)' },
      { criterion: 'Evaluation', left: 'Direct accuracy, Precision/Recall/F1, MSE', right: 'Silhouette score, domain inspection' },
      { criterion: 'Accurate Algorithms', left: 'Linear/Logistic Reg., Decision Tree, Random Forest, SVM, Naive Bayes, KNN', right: 'K-Means, Hierarchical Clustering, DBSCAN, PCA, Apriori, ICA' },
    ],
    examNote: 'Remember: KNN is Supervised, K-Means is Unsupervised (fixes the bhtpa-1.png typo!).',
  },
  {
    id: 't7',
    number: 7,
    category: 'ai_emerging',
    title: 'Propositional Logic vs. First-Order Logic (2019 Exact BHTPA Q!)',
    leftHeader: 'Propositional Logic',
    rightHeader: 'First-Order Logic (FOL)',
    rows: [
      { criterion: 'Basic Unit', left: 'Atomic true/false propositions (P, Q)', right: 'Objects, Relations/Predicates P(x, y), Functions' },
      { criterion: 'Quantifiers', left: 'Not supported', right: 'Universal (∀ — for all) & Existential (∃ — there exists)' },
      { criterion: 'Expressiveness', left: 'Limited — cannot express general rules over domains', right: 'High — models complex real-world relationships' },
      { criterion: 'Example', left: 'P → Q ("If it rains, ground is wet")', right: '∀x (Human(x) → Mortal(x))' },
    ],
  },
  {
    id: 't8',
    number: 8,
    category: 'ai_emerging',
    title: 'Overfitting vs. Underfitting in Machine Learning',
    leftHeader: 'Overfitting (High Variance)',
    rightHeader: 'Underfitting (High Bias)',
    rows: [
      { criterion: 'Training Error', left: 'Very low (memorizes training noise)', right: 'High (fails to capture underlying pattern)' },
      { criterion: 'Test / Unseen Error', left: 'High (poor generalization)', right: 'High (poor on both train & test)' },
      { criterion: 'Causes', left: 'Model too complex, too few samples, too many epochs', right: 'Model too simple, excessive regularization, poor features' },
      { criterion: 'Remedies', left: 'L1/L2 regularization, Dropout, Cross-validation, more data', right: 'Richer model, better feature engineering, lower regularization' },
    ],
  },
  {
    id: 't9',
    number: 9,
    category: 'ai_emerging',
    title: 'RAG vs. Fine-Tuning in Generative AI / LLMs',
    leftHeader: 'RAG (Retrieval-Augmented Generation)',
    rightHeader: 'Fine-Tuning',
    rows: [
      { criterion: 'How It Works', left: 'Retrieves fresh facts from external vector DB into prompt', right: 'Updates model weights on domain-specific training set' },
      { criterion: 'Freshness & Cost', left: 'Real-time updates, lower cost, easy source citations', right: 'Static snapshot, higher GPU training cost' },
      { criterion: 'Best Use Case', left: 'Private docs, policies, reducing hallucinations', right: 'Teaching custom writing style, formatting, niche task behavior' },
    ],
  },
  {
    id: 't10',
    number: 10,
    category: 'dbms_sql',
    title: 'DELETE vs. TRUNCATE vs. DROP in SQL',
    leftHeader: 'DELETE (DML)',
    rightHeader: 'TRUNCATE / DROP (DDL)',
    rows: [
      { criterion: 'Category', left: 'DML (Data Manipulation Language)', right: 'Both TRUNCATE and DROP are DDL' },
      { criterion: 'WHERE Clause', left: 'Supported — removes selected rows', right: 'No WHERE — TRUNCATE clears all rows; DROP removes table itself' },
      { criterion: 'Table Structure', left: 'Preserved', right: 'TRUNCATE: Preserved; DROP: Deleted completely' },
      { criterion: 'Speed & Logging', left: 'Slower (logs each deleted row, fires triggers)', right: 'Very fast (deallocates data pages, resets identity)' },
      { criterion: 'Rollback', left: 'Easily rolled back inside a transaction', right: 'Auto-committed in many engines (engine-dependent)' },
    ],
  },
  {
    id: 't11',
    number: 11,
    category: 'dbms_sql',
    title: 'Primary Key vs. Unique Key vs. Foreign Key',
    leftHeader: 'Primary Key & Unique Key',
    rightHeader: 'Foreign Key',
    rows: [
      { criterion: 'Purpose', left: 'Uniquely identifies rows within the SAME table', right: 'Enforces Referential Integrity across TWO tables' },
      { criterion: 'NULL Allowed?', left: 'Primary Key: NO NULLs; Unique Key: Allows NULL', right: 'YES (unless declared NOT NULL)' },
      { criterion: 'Duplicates?', left: 'NO duplicates allowed', right: 'YES (many child rows can reference one parent key)' },
      { criterion: 'Per-Table Count', left: 'Only 1 Primary Key; Multiple Unique Keys allowed', right: 'Multiple Foreign Keys allowed' },
    ],
  },
  {
    id: 't12',
    number: 12,
    category: 'dbms_sql',
    title: 'WHERE vs. HAVING Clause in SQL',
    leftHeader: 'WHERE',
    rightHeader: 'HAVING',
    rows: [
      { criterion: 'Execution Stage', left: 'Filters individual rows BEFORE GROUP BY', right: 'Filters grouped buckets AFTER GROUP BY' },
      { criterion: 'Aggregate Functions', left: 'Cannot use COUNT/SUM/AVG directly', right: 'Designed specifically for COUNT/SUM/AVG conditions' },
      { criterion: 'SQL Statements', left: 'SELECT, UPDATE, DELETE', right: 'SELECT (with GROUP BY) only' },
    ],
  },
  {
    id: 't13',
    number: 13,
    category: 'dbms_sql',
    title: '3NF vs. BCNF vs. 4NF (Normalization)',
    leftHeader: '3NF & BCNF',
    rightHeader: '4NF',
    rows: [
      { criterion: 'Dependency Removed', left: '3NF: Transitive FD; BCNF: Every determinant X→Y must be superkey', right: 'Eliminates non-trivial Multivalued Dependencies (MVDs)' },
      { criterion: 'Strictness', left: 'BCNF is strictly stronger than 3NF', right: '4NF implies BCNF (for independent multi-valued facts)' },
      { criterion: 'Example Trigger', left: 'Overlapping composite candidate keys violate BCNF', right: 'Employee →→ Skills and Employee →→ Languages in one table' },
    ],
  },
  {
    id: 't14',
    number: 14,
    category: 'dbms_sql',
    title: 'SQL (RDBMS) vs. NoSQL Databases',
    leftHeader: 'SQL (Relational)',
    rightHeader: 'NoSQL (Non-Relational)',
    rows: [
      { criterion: 'Data Model', left: 'Fixed tabular schema (rows & columns)', right: 'Flexible: Document, Key-Value, Column-Family, Graph' },
      { criterion: 'Scaling', left: 'Primarily vertical scaling (scale-up)', right: 'Built for horizontal sharding (scale-out)' },
      { criterion: 'Consistency Model', left: 'Strong ACID transactions', right: 'Often BASE / eventual consistency (CAP tunable)' },
      { criterion: 'Examples', left: 'PostgreSQL, MySQL, Oracle, SQL Server', right: 'MongoDB, Redis, Cassandra, Neo4j' },
    ],
  },
  {
    id: 't15',
    number: 15,
    category: 'networking',
    title: 'TCP vs. UDP (Transport Layer)',
    leftHeader: 'TCP (Transmission Control Protocol)',
    rightHeader: 'UDP (User Datagram Protocol)',
    rows: [
      { criterion: 'Connection', left: 'Connection-oriented (3-way handshake)', right: 'Connectionless (no handshake)' },
      { criterion: 'Reliability', left: 'Reliable — ACKs, retransmissions, ordering', right: 'Best-effort — no ACK or guaranteed order' },
      { criterion: 'Header Size', left: '20 bytes minimum (up to 60 bytes)', right: '8 bytes fixed' },
      { criterion: 'Flow & Congestion', left: 'Sliding window + Slow Start / Congestion Avoidance', right: 'None' },
      { criterion: 'Use Cases', left: 'HTTP/HTTPS, SSH, SMTP, FTP, Banking APIs', right: 'DNS, DHCP, VoIP, Video Streaming, SNMP' },
    ],
  },
  {
    id: 't16',
    number: 16,
    category: 'networking',
    title: 'OSI Model (7 Layers) vs. TCP/IP Model (4 Layers)',
    leftHeader: 'OSI Reference Model',
    rightHeader: 'TCP/IP Model',
    rows: [
      { criterion: 'Top Layers', left: 'Application (7), Presentation (6), Session (5)', right: 'Application Layer (combines 5–7)' },
      { criterion: 'Transport', left: 'Transport Layer (4) — Segments', right: 'Transport Layer (TCP / UDP)' },
      { criterion: 'Network', left: 'Network Layer (3) — Packets / Routing', right: 'Internet Layer (IP, ICMP, ARP)' },
      { criterion: 'Bottom Layers', left: 'Data Link (2 — Frames) & Physical (1 — Bits)', right: 'Network Access / Link Layer (combines 1–2)' },
    ],
  },
  {
    id: 't17',
    number: 17,
    category: 'networking',
    title: 'Switch vs. Router vs. Hub',
    leftHeader: 'Hub (L1) & Switch (L2)',
    rightHeader: 'Router (L3)',
    rows: [
      { criterion: 'OSI Layer', left: 'Hub: Layer 1; Switch: Layer 2 (Data Link)', right: 'Layer 3 (Network)' },
      { criterion: 'Addressing Used', left: 'Hub: None (broadcasts all); Switch: MAC table', right: 'IP address & Routing Table' },
      { criterion: 'Domains', left: 'Switch splits collision domains (1 broadcast domain)', right: 'Splits BOTH collision and broadcast domains' },
      { criterion: 'Role', left: 'Connects hosts within the same LAN/VLAN', right: 'Forwards packets across different IP networks / WAN' },
    ],
  },
  {
    id: 't18',
    number: 18,
    category: 'networking',
    title: 'IPv4 vs. IPv6',
    leftHeader: 'IPv4',
    rightHeader: 'IPv6',
    rows: [
      { criterion: 'Address Size', left: '32-bit (~4.3 billion addresses)', right: '128-bit (3.4 × 10^38 addresses)' },
      { criterion: 'Notation', left: 'Dotted decimal (192.168.1.1)', right: 'Colon-separated hex (2001:db8::1)' },
      { criterion: 'Address Resolution', left: 'ARP (broadcast-based)', right: 'NDP via ICMPv6 (multicast, no broadcast)' },
      { criterion: 'NAT & Security', left: 'Heavy NAT required; IPSec optional', right: 'End-to-end global addressing; IPSec natively supported' },
    ],
  },
  {
    id: 't19',
    number: 19,
    category: 'os_linux_devops',
    title: 'Process vs. Thread',
    leftHeader: 'Process',
    rightHeader: 'Thread (Lightweight Process)',
    rows: [
      { criterion: 'Memory Space', left: 'Own isolated address space (Code, Data, Heap, Stack)', right: 'Shares Code, Data, Heap & open files; PRIVATE Stack & Registers' },
      { criterion: 'Creation & Switch', left: 'Heavyweight (high context-switch overhead)', right: 'Lightweight (fast creation & switching)' },
      { criterion: 'Communication', left: 'Requires IPC (pipes, sockets, shared memory)', right: 'Direct via shared memory (needs mutex/semaphore)' },
      { criterion: 'Fault Isolation', left: 'One process crash does not kill others', right: 'One thread crash can terminate entire process' },
    ],
  },
  {
    id: 't20',
    number: 20,
    category: 'os_linux_devops',
    title: 'Paging vs. Segmentation (Memory Management)',
    leftHeader: 'Paging',
    rightHeader: 'Segmentation',
    rows: [
      { criterion: 'Block Size', left: 'Fixed-size pages & physical frames (e.g., 4 KB)', right: 'Variable-size logical segments (code, stack, heap)' },
      { criterion: 'Fragmentation', left: 'Internal fragmentation (last page partially unused)', right: 'External fragmentation (scattered free memory holes)' },
      { criterion: 'Visibility', left: 'Invisible to programmer (managed by OS/MMU)', right: 'Reflects programmer’s logical program structure' },
      { criterion: 'Lookup Table', left: 'Page Table (accelerated by TLB)', right: 'Segment Table (Base + Limit registers)' },
    ],
  },
  {
    id: 't21',
    number: 21,
    category: 'os_linux_devops',
    title: 'Mutex vs. Semaphore (OS Synchronization)',
    leftHeader: 'Mutex',
    rightHeader: 'Semaphore',
    rows: [
      { criterion: 'Nature', left: 'Locking mechanism (mutual exclusion)', right: 'Signaling mechanism (integer counter, wait/signal)' },
      { criterion: 'Ownership', left: 'Strict ownership — only locker can unlock', right: 'No ownership — any thread/ISR can signal (V)' },
      { criterion: 'Resource Count', left: 'Binary (1 resource at a time)', right: 'Binary (0/1) or Counting (N concurrent slots)' },
    ],
  },
  {
    id: 't22',
    number: 22,
    category: 'os_linux_devops',
    title: 'Docker Containers vs. Virtual Machines (VMs)',
    leftHeader: 'Docker Container',
    rightHeader: 'Virtual Machine (VM)',
    rows: [
      { criterion: 'OS Kernel', left: 'Shares the host OS kernel (isolated user space)', right: 'Runs a full separate Guest OS per VM via Hypervisor' },
      { criterion: 'Startup & Size', left: 'Milliseconds–seconds; MB-sized images', right: 'Minutes to boot; GB-sized disk images' },
      { criterion: 'Isolation', left: 'Process-level (Linux namespaces & cgroups)', right: 'Strong hardware-level isolation' },
      { criterion: 'Orchestration', left: 'Kubernetes (K8s), Docker Swarm', right: 'VMware vSphere, Proxmox, OpenStack' },
    ],
  },
  {
    id: 't23',
    number: 23,
    category: 'os_linux_devops',
    title: 'Incremental vs. Differential Backup & DR Sites',
    leftHeader: 'Incremental Backup / Hot Site',
    rightHeader: 'Differential Backup / Cold Site',
    rows: [
      { criterion: 'What Is Copied', left: 'Incremental: Only changes since LAST backup (any type)', right: 'Differential: All changes since LAST FULL backup' },
      { criterion: 'Storage & Speed', left: 'Smallest storage & fastest backup; slower restore chain', right: 'More storage; faster restore (Full + latest Differential)' },
      { criterion: 'DR Site Readiness', left: 'Hot Site: Live synced hardware, near-zero RTO/RPO', right: 'Cold Site: Empty space/power/cooling, slowest recovery' },
    ],
  },
  {
    id: 't24',
    number: 24,
    category: 'coding_oop_se',
    title: 'Method Overloading vs. Method Overriding & Abstract vs. Interface',
    leftHeader: 'Overloading / Abstract Class',
    rightHeader: 'Overriding / Interface',
    rows: [
      { criterion: 'Polymorphism Type', left: 'Overloading: Compile-time (static) — same class, diff params', right: 'Overriding: Runtime (dynamic) — subclass, same signature' },
      { criterion: 'State & Methods', left: 'Abstract Class: Can have constructors, fields & concrete methods', right: 'Interface: Defines contract; enables multiple inheritance in Java' },
      { criterion: 'C++ Keyword', left: 'Standard function signatures', right: 'virtual keyword (vtable dynamic dispatch)' },
    ],
  },
  {
    id: 't25',
    number: 25,
    category: 'coding_oop_se',
    title: 'Verification vs. Validation & Black-Box vs. White-Box Testing',
    leftHeader: 'Verification / Black-Box',
    rightHeader: 'Validation / White-Box',
    rows: [
      { criterion: 'Core Question', left: 'Verification: "Are we building the product right?" (Specs)', right: 'Validation: "Are we building the right product?" (User needs)' },
      { criterion: 'Code Knowledge', left: 'Black-Box: No internal code knowledge (I/O behavior)', right: 'White-Box: Inspects internal branches, loops, paths' },
      { criterion: 'Techniques', left: 'Equivalence Partitioning, Boundary Value, Beta/UAT', right: 'Statement/Branch Coverage, Cyclomatic Complexity, Unit Tests' },
    ],
  },
];

export const SQL_TEMPLATES: SqlTemplate[] = [
  {
    id: 'sql1',
    number: 1,
    title: 'Second Highest Distinct Salary (Works in Every RDBMS)',
    schema: 'Employees(emp_id, name, dept_id, salary)',
    query: `SELECT MAX(salary) AS second_highest_salary
FROM Employees
WHERE salary < (SELECT MAX(salary) FROM Employees);`,
    tip: 'Handles ties at the top cleanly without relying on vendor-specific LIMIT/TOP syntax.',
  },
  {
    id: 'sql2',
    number: 2,
    title: 'Nth Highest Salary Using DENSE_RANK() Window Function',
    schema: 'Employees(emp_id, name, salary)',
    query: `SELECT salary
FROM (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM Employees
) ranked
WHERE rnk = 3;`,
    tip: 'Use DENSE_RANK() (1, 2, 2, 3) instead of RANK() (1, 2, 2, 4) when ties exist.',
  },
  {
    id: 'sql3',
    number: 3,
    title: 'Department-Wise Average Salary Above Threshold (JOIN + GROUP BY + HAVING)',
    schema: 'Departments(dept_id, dept_name), Employees(emp_id, dept_id, salary)',
    query: `SELECT d.dept_name, COUNT(e.emp_id) AS emp_count, AVG(e.salary) AS avg_salary
FROM Departments d
INNER JOIN Employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_name
HAVING AVG(e.salary) > 60000
ORDER BY avg_salary DESC;`,
    tip: 'Never put AVG(e.salary) > 60000 in WHERE—aggregate filters MUST go in HAVING.',
  },
  {
    id: 'sql4',
    number: 4,
    title: 'Find Departments with ZERO Employees (LEFT JOIN + IS NULL)',
    schema: 'Departments(dept_id, dept_name), Employees(emp_id, dept_id)',
    query: `SELECT d.dept_id, d.dept_name
FROM Departments d
LEFT JOIN Employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;`,
    tip: 'Anti-join pattern—far faster and cleaner than NOT IN (which breaks if NULL exists).',
  },
  {
    id: 'sql5',
    number: 5,
    title: 'Employees Earning More Than Their Own Manager (Self-Join)',
    schema: 'Employees(emp_id, name, salary, manager_id)',
    query: `SELECT e.name AS employee_name, e.salary, m.name AS manager_name, m.salary AS mgr_salary
FROM Employees e
INNER JOIN Employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;`,
    tip: 'Classic BUET / Bank AP written favorite—alias the same table twice as e and m.',
  },
  {
    id: 'sql6',
    number: 6,
    title: 'Find Duplicate Email Addresses',
    schema: 'Users(user_id, email)',
    query: `SELECT email, COUNT(*) AS occurrences
FROM Users
GROUP BY email
HAVING COUNT(*) > 1;`,
    tip: 'Remember COUNT(*) counts all rows while COUNT(col) ignores NULL values.',
  },
  {
    id: 'sql7',
    number: 7,
    title: 'Create Table with Primary Key, Foreign Key, Unique & Check Constraints',
    schema: 'DDL Schema Creation',
    query: `CREATE TABLE Projects (
  project_id INT PRIMARY KEY,
  project_code VARCHAR(20) UNIQUE NOT NULL,
  dept_id INT NOT NULL,
  budget DECIMAL(12, 2) CHECK (budget > 0),
  FOREIGN KEY (dept_id) REFERENCES Departments(dept_id) ON DELETE RESTRICT
);`,
    tip: 'Mentioning ON DELETE CASCADE / RESTRICT shows mature RDBMS understanding.',
  },
  {
    id: 'sql8',
    number: 8,
    title: 'Employees Earning Above Their Own Department Average (Correlated Subquery)',
    schema: 'Employees(emp_id, name, dept_id, salary)',
    query: `SELECT e.name, e.dept_id, e.salary
FROM Employees e
WHERE e.salary > (
  SELECT AVG(e2.salary)
  FROM Employees e2
  WHERE e2.dept_id = e.dept_id
);`,
    tip: 'The inner query references outer table alias e—explain that it evaluates per department.',
  },
  {
    id: 'sql9',
    number: 9,
    title: 'Conditional Salary Raise Using UPDATE + CASE',
    schema: 'Employees(emp_id, dept_id, salary)',
    query: `UPDATE Employees
SET salary = CASE
  WHEN salary < 40000 THEN salary * 1.15
  ELSE salary * 1.05
END
WHERE dept_id = 10;`,
    tip: 'Always include a WHERE clause in UPDATE/DELETE to avoid modifying the entire table.',
  },
  {
    id: 'sql10',
    number: 10,
    title: 'SQL Execution Order Reference (Must Memorize!)',
    schema: 'Logical Clause Evaluation Sequence',
    query: `-- 1. FROM & JOIN   (gather tables)
-- 2. WHERE         (filter individual rows)
-- 3. GROUP BY      (form groups)
-- 4. HAVING        (filter aggregated groups)
-- 5. SELECT        (compute expressions & aliases)
-- 6. DISTINCT      (remove duplicate output rows)
-- 7. ORDER BY      (sort final result)
-- 8. LIMIT / FETCH (truncate output count)`,
    tip: 'Explains why SELECT column aliases cannot be used inside WHERE.',
  },
];

export const CODE_TEMPLATES: CodeTemplate[] = [
  {
    id: 'c1',
    number: 1,
    title: 'Check Prime Number (Optimal O(√n))',
    language: 'C / C++',
    complexity: 'Time: O(√n) | Space: O(1)',
    code: `bool isPrime(int n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`,
    pythonNote: 'Python: check n <= 1 -> False; loop i from 2 to int(n**0.5)+1 and test n % i == 0.',
  },
  {
    id: 'c2',
    number: 2,
    title: 'Check Palindrome String (Two-Pointer)',
    language: 'C / C++',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `bool isPalindrome(const char s[]) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        l++;
        r--;
    }
    return true;
}`,
    pythonNote: 'Python one-liner: `s == s[::-1]` (or two-pointer loop for O(1) extra space).',
  },
  {
    id: 'c3',
    number: 3,
    title: 'Binary Search (Iterative — Zero Overflow Mid)',
    language: 'C / C++',
    complexity: 'Time: O(log n) | Space: O(1)',
    code: `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1; // Not found
}`,
    pythonNote: 'Using `low + (high - low) // 2` avoids 32-bit integer overflow—classic BUET bonus point!',
  },
  {
    id: 'c4',
    number: 4,
    title: 'Reverse a Singly Linked List (Iterative)',
    language: 'C / C++',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `struct Node { int data; Node* next; };

Node* reverseList(Node* head) {
    Node *prev = nullptr, *curr = head, *nextNode = nullptr;
    while (curr != nullptr) {
        nextNode = curr->next; // save next
        curr->next = prev;     // reverse link
        prev = curr;           // advance prev
        curr = nextNode;       // advance curr
    }
    return prev;
}`,
    pythonNote: 'Python tuple swap: `prev, curr = None, head` then inside loop `curr.next, prev, curr = prev, curr, curr.next`.',
  },
  {
    id: 'c5',
    number: 5,
    title: 'Stack Implementation Using Array (Push, Pop, Peek)',
    language: 'C / C++',
    complexity: 'Push/Pop/Peek: O(1)',
    code: `#define MAX 100
int st[MAX], top = -1;

bool push(int val) {
    if (top == MAX - 1) return false; // Overflow
    st[++top] = val;
    return true;
}
int pop() {
    if (top == -1) return -1; // Underflow
    return st[top--];
}`,
    pythonNote: 'Always explicitly show Overflow (`top == MAX - 1`) and Underflow (`top == -1`) guards!',
  },
  {
    id: 'c6',
    number: 6,
    title: 'Iterative Fibonacci (Avoids Exponential O(2^n) Recursion)',
    language: 'C / C++',
    complexity: 'Time: O(n) | Space: O(1)',
    code: `long long fibonacci(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
    pythonNote: 'Mention that naive recursion takes O(2^n) while iterative/DP takes O(n) time and O(1) space.',
  },
  {
    id: 'c7',
    number: 7,
    title: 'Runtime Polymorphism via Virtual Function (C++ OOP)',
    language: 'C++',
    complexity: 'Dynamic Dispatch via vtable',
    code: `class Shape {
public:
    virtual double area() const = 0; // Pure virtual -> Abstract class
    virtual ~Shape() {}
};
class Circle : public Shape {
    double r;
public:
    Circle(double radius) : r(radius) {}
    double area() const override { return 3.14159 * r * r; }
};
// Usage: Shape* s = new Circle(5); cout << s->area();`,
    pythonNote: 'Demonstrates Abstraction, Encapsulation (private r), Inheritance, and Runtime Polymorphism in 12 lines!',
  },
  {
    id: 'c8',
    number: 8,
    title: 'Optimized Bubble Sort (Early Exit When Sorted)',
    language: 'C / C++',
    complexity: 'Best: O(n) | Worst/Avg: O(n²) | Space: O(1)',
    code: `void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;
                swapped = true;
            }
        }
        if (!swapped) break; // Already sorted
    }
}`,
    pythonNote: 'The `swapped` flag upgrades Best Case from O(n²) to O(n)—graders specifically check for it.',
  },
  {
    id: 'c9',
    number: 9,
    title: 'Binary Tree Traversals (Inorder, Preorder, Postorder)',
    language: 'C / C++',
    complexity: 'Time: O(n) | Space: O(h) recursion stack',
    code: `void inorder(Node* root) {   // Left -> Root -> Right (Sorted for BST!)
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}
// Preorder: Root -> Left -> Right | Postorder: Left -> Right -> Root`,
    pythonNote: 'In a BST, Inorder always outputs keys in ascending sorted order.',
  },
  {
    id: 'c10',
    number: 10,
    title: 'Preventing SQL Injection via Parameterized Query',
    language: 'Python / Pseudo-Backend',
    complexity: 'Separates SQL Code from User Data',
    code: `# UNSAFE (Vulnerable to "' OR '1'='1"):
# query = f"SELECT * FROM users WHERE email = '{user_input}'"

# SAFE (Parameterized / Prepared Statement):
cursor.execute(
    "SELECT user_id, password_hash FROM users WHERE email = %s",
    (user_input,)
)`,
    pythonNote: 'In Java use `PreparedStatement` with `?`; in PHP PDO use `prepare()` + `execute([$input])`.',
  },
];

export const WORKED_CASES: WorkedCase[] = [
  {
    id: 'wc1',
    number: 1,
    category: 'networking',
    title: 'IPv4 CIDR Subnetting: Split 192.168.50.0/24 into 4 Equal Subnets',
    prompt: 'A Hi-Tech Park receives 192.168.50.0/24 and needs 4 equal subnets. Find new prefix, subnet mask, usable hosts per subnet, and full address table.',
    steps: [
      '1. Subnets needed = 4 = 2^2 → borrow k = 2 host bits.',
      '2. New prefix = /24 + 2 = /26 → Subnet Mask = 255.255.255.192.',
      '3. Host bits left = 32 - 26 = 6 → Block size = 2^6 = 64; Usable hosts per subnet = 64 - 2 = 62.',
      '4. Subnet 1: Net 192.168.50.0 | Usable .1–.62 | Broadcast .63',
      '5. Subnet 2: Net 192.168.50.64 | Usable .65–.126 | Broadcast .127',
      '6. Subnet 3: Net 192.168.50.128 | Usable .129–.190 | Broadcast .191',
      '7. Subnet 4: Net 192.168.50.192 | Usable .193–.254 | Broadcast .255',
    ],
    finalAnswer: '/26 (255.255.255.192), 62 usable hosts per subnet, block increments of 64.',
  },
  {
    id: 'wc2',
    number: 2,
    category: 'os_linux_devops',
    title: 'CPU Scheduling: Non-Preemptive SJF Gantt Chart & Averages',
    prompt: 'Four processes arrive at t = 0: P1(BT=7), P2(BT=4), P3(BT=1), P4(BT=4). Draw Gantt chart and calculate Average Waiting Time & Average Turnaround Time.',
    steps: [
      '1. Sort by shortest Burst Time (tie broken by FCFS): P3(1) → P2(4) → P4(4) → P1(7).',
      '2. Gantt Chart: | P3 (0–1) | P2 (1–5) | P4 (5–9) | P1 (9–16) |',
      '3. Completion Times (CT): P3 = 1, P2 = 5, P4 = 9, P1 = 16.',
      '4. Since Arrival Time (AT) = 0, TAT = CT - 0 = {1, 5, 9, 16} → Avg TAT = (1+5+9+16)/4 = 31/4 = 7.75 ms.',
      '5. Waiting Time (WT = TAT - BT): P3 = 0, P2 = 1, P4 = 5, P1 = 9 → Avg WT = (0+1+5+9)/4 = 15/4 = 3.75 ms.',
    ],
    finalAnswer: 'Avg Waiting Time = 3.75 ms | Avg Turnaround Time = 7.75 ms.',
  },
  {
    id: 'wc3',
    number: 3,
    category: 'ai_emerging',
    title: 'A* Search Trace (f(n) = g(n) + h(n)) — Exact 2019 BHTPA Graph!',
    prompt: 'Start = P, Goal = T. Edges: P→Q(1), P→R(4), Q→R(2), Q→S(5), Q→T(12), R→S(2), S→T(3). Heuristics: h(P)=7, h(Q)=6, h(R)=2, h(S)=1, h(T)=0.',
    steps: [
      '1. Expand P: f(P→Q) = 1 + 6 = 7; f(P→R) = 4 + 2 = 6. Pick lowest f = 6 (P→R).',
      '2. Expand P→R: f(P→R→S) = (4+2) + 1 = 7. Open set: {P→Q: 7, P→R→S: 7}.',
      '3. Expand P→Q: f(P→Q→R) = (1+2)+2 = 5; f(P→Q→S) = (1+5)+1 = 7; f(P→Q→T) = (1+12)+0 = 13.',
      '4. Lowest f is 5 (P→Q→R). Expand it: f(P→Q→R→S) = (1+2+2)+1 = 6.',
      '5. Lowest f is 6 (P→Q→R→S). Expand it: f(P→Q→R→S→T) = (1+2+2+3)+0 = 8.',
      '6. Check remaining open paths: P→R→S→T = 9, P→Q→S→T = 9, P→Q→T = 13. Lowest goal cost is 8!',
    ],
    finalAnswer: 'Optimal Path: P → Q → R → S → T with minimum total cost = 8.',
  },
  {
    id: 'wc4',
    number: 4,
    category: 'dbms_sql',
    title: 'Step-by-Step Normalization: 1NF → 2NF → 3NF',
    prompt: 'Normalize OrderReport(OrderID, OrderDate, CustID, CustName, DeptID, DeptHead, {ProdID, ProdName, Qty, UnitPrice}).',
    steps: [
      '1. 1NF (Remove repeating groups — atomic fields): Composite PK = (OrderID, ProdID). Every cell holds 1 atomic value.',
      '2. 2NF (Remove partial dependencies on part of composite PK):',
      '   • Orders(OrderID [PK], OrderDate, CustID, CustName, DeptID, DeptHead)',
      '   • Products(ProdID [PK], ProdName, UnitPrice)',
      '   • OrderItems(OrderID [PK, FK], ProdID [PK, FK], Qty)',
      '3. 3NF (Remove transitive dependencies among non-key attributes: OrderID → CustID → CustName and OrderID → DeptID → DeptHead):',
      '   • Customers(CustID [PK], CustName) | Departments(DeptID [PK], DeptHead)',
      '   • Orders(OrderID [PK], OrderDate, CustID [FK], DeptID [FK])',
    ],
    finalAnswer: '5 clean 3NF/BCNF tables: Customers, Departments, Orders, Products, OrderItems.',
  },
  {
    id: 'wc5',
    number: 5,
    category: 'ai_emerging',
    title: 'Blockchain Anatomy & Tamper Detection (2019 Exact BHTPA Q!)',
    prompt: 'Explain how Blockchain guarantees immutability using linked cryptographic hashes.',
    steps: [
      '1. Block 0 (Genesis Block): [ Data: Tx0 | PrevHash: 0000... | Hash: H0 ]',
      '2. Block 1: [ Data: Tx1 | PrevHash: H0 | Hash: H1 = SHA256(Tx1 + H0 + Nonce) ]',
      '3. Block 2: [ Data: Tx2 | PrevHash: H1 | Hash: H2 = SHA256(Tx2 + H1 + Nonce) ]',
      '4. Tamper Attack: If an attacker modifies Tx1 inside Block 1, Block 1’s hash changes from H1 to H1′.',
      '5. Chain Break: Block 2 still stores PrevHash = H1 ≠ H1′, immediately invalidating Block 2 and every subsequent block across all distributed P2P consensus nodes.',
    ],
    finalAnswer: 'Cryptographic hash chaining + decentralized P2P consensus (PoW/PoS) makes altering past blocks computationally infeasible.',
  },
];
