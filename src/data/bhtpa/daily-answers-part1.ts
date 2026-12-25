export interface DailyAnswerSection {
  heading: string;
  body: string;
}

export interface DailyAnswerEntry {
  summary: string;
  sections: DailyAnswerSection[];
}

export const DAILY_ANSWERS_PART1: Record<string, DailyAnswerEntry> = {
  // =========================================================================
  // DAY 1 — Dec 23: Cyber Security, Cryptography & BHTPA Core Foundation
  // =========================================================================
  d1_cse: {
    summary: 'Complete BUET-style written notes for 10 Cyber Attacks, 2FA, Symmetric vs. Asymmetric Crypto, Digital Signature, OWASP defenses, IDS/IPS, and Zero Trust.',
    sections: [
      {
        heading: '1. Ten Major Cyber Attacks & Primary Defenses (2019 BHTPA Q1)',
        body: `• DoS / DDoS (Distributed Denial of Service): Floods servers/bandwidth with traffic from botnets to disrupt availability. Defense: Rate limiting (HTTP 429), CDN/Anycast scrubbing, WAF.
• SQL Injection (SQLi): Injects malicious SQL payloads (e.g., ' OR '1'='1) into untrusted input to read/modify DB data. Defense: Parameterized queries / Prepared Statements.
• Cross-Site Scripting (XSS): Injects malicious JavaScript into web pages viewed by victims (Stored, Reflected, DOM). Defense: Context-aware output encoding, HttpOnly cookies, Content Security Policy (CSP).
• Cross-Site Request Forgery (CSRF): Tricks an authenticated user’s browser into submitting forged state-changing requests. Defense: Anti-CSRF synchronizer tokens + SameSite=Strict/Lax cookies.
• Man-in-the-Middle (MITM): Attacker secretly intercepts/alters traffic between two parties. Defense: TLS 1.3 (HTTPS), HSTS, certificate pinning.
• Phishing / Spear Phishing: Fraudulent emails/sites tricking users into revealing credentials. Defense: User awareness training, SPF/DKIM/DMARC, FIDO2/hardware MFA.
• Ransomware: Malware that encrypts victim files and demands payment for decryption keys. Defense: Offline immutable 3-2-1 backups, endpoint EDR, network segmentation.
• Brute-Force & Dictionary Attacks: Systematically guessing passwords. Defense: Account lockout, rate limiting, salted slow hashing (Argon2/bcrypt), MFA.
• Password Spraying: Trying a few common passwords across many accounts to evade lockout. Defense: MFA + anomaly detection.
• Zero-Day Exploit: Attacks an unknown, unpatched software vulnerability before a vendor fix exists. Defense: Defense-in-depth, least privilege, behavioral IPS/EDR.`,
      },
      {
        heading: '2. Two-Factor Authentication (2FA) & Real Examples (2019 BHTPA Q3)',
        body: `Definition: 2FA requires verifying identity using TWO independent categories from:
  1. Something you KNOW (Password, PIN)
  2. Something you HAVE (Smart card, ATM card, Phone OTP, Hardware key)
  3. Something you ARE (Fingerprint, Face ID, Retina scan)

Real-World Examples:
  (i) ATM Withdrawal: Physical Debit Card (Possession) + 4-digit PIN (Knowledge).
  (ii) Online Banking / Mobile Financial Service: Login Password (Knowledge) + SMS/App Time-based OTP (Possession).
  (iii) Corporate VPN / Email Login: Username & Password (Knowledge) + Google/Microsoft Authenticator TOTP or YubiKey (Possession).
  (iv) Government Biometric Terminal: Smart NID Card (Possession) + Fingerprint scan (Inherence).`,
      },
      {
        heading: '3. Symmetric vs. Asymmetric Cryptography (2019 BHTPA Q4)',
        body: `Basis             | Symmetric Key                  | Asymmetric Key (Public-Key)
------------------|--------------------------------|------------------------------------------
Keys Used         | 1 shared secret key            | Key pair: Public Key & Private Key
Speed             | Very fast (bulk encryption)    | Slow (used for key exchange & signatures)
Key Size          | 128, 192, or 256 bits          | 2048–4096 bits (RSA) / 256-bit (ECC)
Key Distribution  | Difficult (needs safe channel) | Easy (Public key published via PKI/CA)
Security Goals    | Confidentiality only           | Confidentiality, Auth & Non-repudiation
Examples          | AES, DES, 3DES, ChaCha20       | RSA, ECC, Diffie-Hellman, DSA`,
      },
      {
        heading: '4. Digital Signature Flow, Firewall/IDS/IPS & Zero Trust',
        body: `Digital Signature Flow (Guarantees Integrity + Authenticity + Non-repudiation):
  [Message M] --SHA-256--> [Hash H] --Encrypt with SENDER Private Key--> [Signature S]
  Receiver computes H' = SHA-256(M) and decrypts S with SENDER Public Key -> H. If H == H', message is authentic & untampered.

Firewall vs. IDS vs. IPS:
  • Network Firewall: Filters traffic at L3/L4 (IP/port/state); WAF filters L7 HTTP (SQLi/XSS).
  • IDS (Intrusion Detection): Passive monitor via SPAN/TAP port; detects & alerts SOC/SIEM.
  • IPS (Intrusion Prevention): Sits inline; actively drops malicious packets & blocks IPs in real time.

Zero Trust Architecture:
  • Core principle: "Never trust, always verify." No implicit trust for internal LAN traffic.
  • Pillars: Continuous authentication/MFA, Least Privilege Access, Micro-segmentation, End-to-end encryption.`,
      },
    ],
  },
  d1_bangla: {
    summary: 'Essay #1 complete Bangla outline ("তথ্যপ্রযুক্তি খাত ও হাই-টেক পার্ক") + solved E→B translation.',
    sections: [
      {
        heading: 'প্রবন্ধ #১: বাংলাদেশের তথ্যপ্রযুক্তি খাতের বিকাশে হাই-টেক পার্কের ভূমিকা ও সম্ভাবনা',
        body: `১. ভূমিকা: তৈরি পোশাক (RMG) নির্ভর অর্থনীতি থেকে বেরিয়ে জ্ঞানভিত্তিক ডিজিটাল অর্থনীতি গড়তে তথ্যপ্রযুক্তি (IT/ITES) খাত বাংলাদেশের সবচেয়ে সম্ভাবনাময় ক্ষেত্র।
২. প্রাতিষ্ঠানিক ভিত্তি: 'বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ আইন, ২০১০'-এর অধীনে ICT ডিভিশনের তত্ত্বাবধানে BHTPA প্রতিষ্ঠিত হয়।
৩. অবকাঠামোগত অগ্রগতি:
   • গাজীপুরের কালিয়াকৈর হাই-টেক সিটি (৩৫৫ একর; এখানে টিয়ার-৪ ন্যাশনাল ডেটা সেন্টার অবস্থিত)।
   • যশোর সফটওয়্যার টেকনোলজি পার্ক (ঢাকার বাইরে প্রথম পূর্ণাঙ্গ STP), ঢাকার জনতা টাওয়ার STP, সিলেট ইলেকট্রনিক সিটি ও রাজশাহী হাই-টেক পার্ক।
   • জেলা পর্যায়ে আইটি ট্রেনিং ও ইনকিউবেশন সেন্টার স্থাপন।
৪. বিনিয়োগ সুবিধা ও অর্থনৈতিক অবদান: ওয়ান-স্টপ সার্ভিস (OSS), কর অবকাশ (Tax Holiday), শুল্কমুক্ত মূলধনী যন্ত্রপাতি আমদানি এবং স্টার্টআপ সহায়তার মাধ্যমে সফটওয়্যার রপ্তানি ও লক্ষাধিক তরুণের কর্মসংস্থান তৈরি হচ্ছে।
৫. চ্যালেঞ্জসমূহ: এআই ও ক্লাউড প্রযুক্তিতে দক্ষ জনবল ঘাটতি, মেধাপাচার (Brain Drain), আন্তর্জাতিক পেমেন্ট গেটওয়ে সীমাবদ্ধতা ও সাইবার নিরাপত্তা ঝুঁকি।
৬. করণীয় ও উপসংহার: বিশ্ববিদ্যালয়-ইন্ডাস্ট্রি সংযোগ, গবেষণা ও উদ্ভাবনে বিনিয়োগ এবং স্বচ্ছ ব্যবস্থাপনার মাধ্যমে হাই-টেক পার্কসমূহ বাংলাদেশকে দক্ষিণ এশিয়ার অন্যতম প্রযুক্তি হাবে পরিণত করতে পারে।`,
      },
      {
        heading: 'ইংরেজি থেকে বাংলা অনুবাদ (Day 1 Practice)',
        body: `English: "Hi-Tech Parks are designed to create an enabling ecosystem where startups, researchers, and global technology firms can collaborate. To maximize their economic impact, authorities must prioritize skill development alongside physical infrastructure."

আদর্শ বাংলা অনুবাদ:
"হাই-টেক পার্কগুলো এমন একটি অনুকূল পরিবেশ (ইকোসিস্টেম) তৈরির উদ্দেশ্যে নির্মিত হয়েছে, যেখানে স্টার্টআপ, গবেষক এবং বৈশ্বিক প্রযুক্তি প্রতিষ্ঠানসমূহ একসাথে কাজ করতে পারে। এগুলোর অর্থনৈতিক প্রভাব সর্বাধিক করতে কর্তৃপক্ষকে ভৌত অবকাঠামোর পাশাপাশি দক্ষতা উন্নয়নকেও অগ্রাধিকার দিতে হবে।"`,
      },
    ],
  },
  d1_english: {
    summary: '300-word Focus Essay #1 on Hi-Tech Parks & IT Exports + solved B→E translation.',
    sections: [
      {
        heading: 'Focus Essay #1: Role of Hi-Tech Parks & IT Exports in Bangladesh’s Economy',
        body: `For decades, Bangladesh’s export basket has relied heavily on Ready-Made Garments (RMG), leaving the economy exposed to external demand shocks. Diversifying into Information Technology and IT-Enabled Services (IT/ITES) is therefore a strategic necessity—and the Bangladesh Hi-Tech Park Authority (BHTPA) sits at the center of this transition.

Established under the BHTPA Act of 2010, the authority develops dedicated Hi-Tech Parks, Software Technology Parks (STPs), and district-level IT Incubation Centers. Flagship facilities—including Kaliakoir Hi-Tech City (housing the Tier-IV National Data Center), Jashore STP, Janata Tower STP, and parks in Rajshahi and Sylhet—provide plug-and-play workspaces, high-speed connectivity, and One-Stop Service (OSS) licensing. Coupled with tax holidays and duty-free hardware imports, these incentives encourage both multinational tech firms and domestic startups to scale software development, BPO, and hardware assembly.

However, physical buildings alone cannot guarantee billion-dollar IT exports. Four bottlenecks persist: (1) a skills mismatch between traditional university curricula and modern demand in AI, cloud computing, and cybersecurity; (2) brain drain of experienced software engineers; (3) cross-border payment and venture-capital constraints; and (4) rising cyber threats requiring strict compliance with global standards like ISO 27001.

To unlock full potential, Bangladesh must align academia with industry through applied labs inside Hi-Tech Parks, streamline export-repatriation channels for freelancers and SaaS companies, and foster transparent public-private partnerships. With sustained focus on talent and governance, Hi-Tech Parks can transform Bangladesh’s demographic dividend into a globally competitive knowledge economy.`,
      },
      {
        heading: 'Bangla to English Translation (Day 1 Practice)',
        body: `বাংলা: "তথ্যপ্রযুক্তি খাতে দক্ষ জনশক্তি তৈরি করতে হলে শিক্ষাব্যবস্থায় ব্যবহারিক প্রোগ্রামিং ও গবেষণার ওপর জোর দিতে হবে। হাই-টেক পার্কগুলোতে দেশীয় স্টার্টআপদের জন্য সহজ শর্তে অর্থায়ন নিশ্চিত করা জরুরি।"

Model English Translation:
"To build a skilled workforce in the information technology sector, the education system must emphasize practical programming and research. It is also essential to ensure accessible financing on flexible terms for local startups operating inside Hi-Tech Parks."`,
      },
    ],
  },
  d1_gk: {
    summary: '1-page high-yield BHTPA & ICT Division bullet sheet (guaranteed 5–8 marks in GK & Viva).',
    sections: [
      {
        heading: 'BHTPA & Bangladesh ICT Division Master Fact Sheet',
        body: `• Legal Foundation: Bangladesh Hi-Tech Park Authority Act, 2010 (statutory body).
• Parent Ministry / Division: ICT Division under Ministry of Posts, Telecommunications and Information Technology.
• Core Mandate: Establish, manage, and operate Hi-Tech Parks, Software Technology Parks (STPs), and IT Training & Incubation Centers; promote IT/ITES investment & startups.
• Flagship Parks:
  - Kaliakoir Hi-Tech City (Gazipur, ~355 acres) — flagship park; houses the National Tier-IV Data Center.
  - Jashore Software Technology Park (Jashore) — first fully operational STP outside Dhaka.
  - Janata Tower STP (Karwan Bazar, Dhaka) — first STP inside Dhaka.
  - Sylhet Electronic City (Companiganj, Sylhet) & Rajshahi Hi-Tech Park (Rajshahi).
• Investor Services: One-Stop Service (OSS) portal, tax holidays, duty-free capital machinery import, bonded warehouse support.
• Sister ICT Agencies:
  - BCC (Bangladesh Computer Council): Core technical wing; maintains BGD e-GOV CIRT (Cyber Incident Response Team) & National Data Center.
  - DoICT (Department of ICT): Field-level ICT implementation across districts/upazilas.
  - Startup Bangladesh Limited: Government-backed venture capital fund for local tech startups.
  - Trade Associations: BASIS (Software & Information Services), BACCO (Contact Center & Outsourcing), ISPAB, BCS.`,
      },
    ],
  },

  // =========================================================================
  // DAY 2 — Dec 24: AI, Machine Learning, Blockchain & First-Order Logic
  // =========================================================================
  d2_cse: {
    summary: 'Complete written answers for Supervised/Unsupervised/RL (book error fixed!), A* trace, FOL, Blockchain diagram, and 2026 LLM/ML concepts.',
    sections: [
      {
        heading: '1. Supervised vs. Unsupervised vs. Reinforcement Learning (2019 Q2 — Corrected!)',
        body: `• Supervised Learning: Trains on labeled data (input X, known target y) to predict classes or numeric values.
  5+ Accurate Algorithms: (1) Linear Regression, (2) Logistic Regression, (3) Decision Tree, (4) Random Forest, (5) Support Vector Machine (SVM), (6) K-Nearest Neighbors (KNN), (7) Naive Bayes.
• Unsupervised Learning: Finds hidden patterns/clusters in unlabeled data (X only).
  5+ Accurate Algorithms: (1) K-Means Clustering, (2) Hierarchical Clustering, (3) DBSCAN, (4) Principal Component Analysis (PCA), (5) Apriori (Association Rules), (6) Independent Component Analysis (ICA).
• Reinforcement Learning (RL): An agent interacts with an environment, takes actions, and learns a policy maximizing cumulative rewards (e.g., Q-Learning, Deep Q-Network / DQN, PPO).`,
      },
      {
        heading: '2. A* Search Algorithm & Worked Trace (2019 Q5)',
        body: `Definition: A* is an informed best-first shortest-path search algorithm minimizing:
  f(n) = g(n) + h(n)
  • g(n): Exact path cost from Start node to node n.
  • h(n): Heuristic estimate of remaining cost from n to Goal.
  • Admissibility: If 0 <= h(n) <= h*(n) (never overestimates true cost), A* is guaranteed COMPLETE and OPTIMAL.

Worked Trace (2019 Graph: Start P → Goal T; Edges P-Q=1, P-R=4, Q-R=2, Q-S=5, Q-T=12, R-S=2, S-T=3; h: P=7, Q=6, R=2, S=1, T=0):
  Step 1 (Expand P): f(P→Q)=1+6=7, f(P→R)=4+2=6  → Pick P→R (6).
  Step 2 (Expand P→R): f(P→R→S)=6+1=7. Frontier: {P→Q:7, P→R→S:7}.
  Step 3 (Expand P→Q): f(P→Q→R)=3+2=5, f(P→Q→S)=6+1=7, f(P→Q→T)=13+0=13 → Pick P→Q→R (5).
  Step 4 (Expand P→Q→R): f(P→Q→R→S)=5+1=6 → Pick P→Q→R→S (6).
  Step 5 (Expand P→Q→R→S): f(P→Q→R→S→T)=8+0=8. All remaining frontier paths >= 7 and reach T at >= 9.
  Optimal Path: P → Q → R → S → T (Total Cost = 8).`,
      },
      {
        heading: '3. First-Order Logic (2019 Q7) & Blockchain Process (2019 Q6)',
        body: `First-Order Logic (FOL / Predicate Calculus):
  Extends propositional logic with Objects (constants/variables), n-ary Predicates (relations like Student(x), Parent(x, y)), Functions (FatherOf(x)), and Quantifiers:
  • Universal Quantifier (∀): ∀x (Programmer(x) → UsesLogic(x))
  • Existential Quantifier (∃): ∃x (Park(x) ∧ LocatedIn(x, Gazipur))

Blockchain Process (Draw 3 Linked Boxes on Exam Paper!):
  [Block 0: Genesis]  --->  [Block 1]                --->  [Block 2]
  Data: Tx0                 Data: Tx1                      Data: Tx2
  PrevHash: 0000            PrevHash: H0                   PrevHash: H1
  Hash: H0                  Hash: H1 = SHA256(Tx1+H0)      Hash: H2 = SHA256(Tx2+H1)
  • Immutability: Altering Tx1 changes H1 to H1'. Block 2 still stores PrevHash = H1 != H1', instantly breaking the chain across all distributed P2P nodes validated via consensus (PoW/PoS).`,
      },
      {
        heading: '4. Modern 2026 ML & LLM Concepts (Hot on Dec 11 BB AD ICT!)',
        body: `• Transformer Architecture: Uses Self-Attention (Multi-Head Attention) to weigh relationships between all tokens in parallel—foundation of GPT/LLMs.
• LLM Hallucination: Confident generation of factually false info. Mitigated via RAG (Retrieval-Augmented Generation using vector DBs like Pinecone/pgvector), lower temperature (0.0 for deterministic output), and grounding prompts.
• Overfitting vs. Underfitting: Overfitting = low train error, high test error (high variance; fix via L1/L2 regularization, dropout, cross-validation, more data). Underfitting = high error on both (high bias).
• Classification Metrics (Imbalanced Data): Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1-Score = 2×(P×R)/(P+R).`,
      },
    ],
  },
  d2_bangla: {
    summary: 'Essay #2 outline ("কৃত্রিম বুদ্ধিমত্তা") + 25 high-frequency সন্ধি বিচ্ছেদ ও সমাস with exact answers.',
    sections: [
      {
        heading: 'প্রবন্ধ #২: কৃত্রিম বুদ্ধিমত্তা (AI): সম্ভাবনা ও চ্যালেঞ্জ',
        body: `১. ভূমিকা: যন্ত্রের মাধ্যমে মানুষের বুদ্ধিবৃত্তিক কাজ (বিশ্লেষণ, সিদ্ধান্ত, ভাষা বোঝা) সম্পাদনের প্রযুক্তিই কৃত্রিম বুদ্ধিমত্তা।
২. প্রয়োগক্ষেত্র: স্বাস্থ্যসেবা (রোগ নির্ণয়), কৃষি (স্মার্ট সেচ ও ফসল পর্যবেক্ষণ), ব্যাংকিং (জালিয়াতি শনাক্তকরণ), ই-গভর্ন্যান্স ও শিক্ষা।
৩. বাংলাদেশের সম্ভাবনা: তরুণ সফটওয়্যার প্রকৌশলীদের এআই, ডেটা সায়েন্স ও অটোমেশনে দক্ষ করে রপ্তানি আয় বৃদ্ধি।
৪. ঝুঁকি ও চ্যালেঞ্জ: কর্মসংস্থান হ্রাসের আশঙ্কা, ডিপফেক ও গুজব (Hallucination/Misinformation), ডেটা গোপনীয়তা লঙ্ঘন ও সাইবার আক্রমণ।
৫. করণীয় ও উপসংহার: জাতীয় এআই নীতিমালা, নৈতিক ব্যবহার নিশ্চিতকরণ এবং দক্ষতা পুনর্গঠন (Reskilling) জরুরি।`,
      },
      {
        heading: '২৫টি অতি গুরুত্বপূর্ণ সন্ধি বিচ্ছেদ ও সমাস (উত্তরসহ)',
        body: `সন্ধি বিচ্ছেদ (১৩টি):
১. রত্নাকর = রত্ন + আকর       ২. বিদ্যালয় = বিদ্যা + আলয়     ৩. ইত্যাদি = ইতি + আদি
৪. নাবিক = নৌ + ইক            ৫. পবিত্র = পো + ইত্র           ৬. গায়ক = গৈ + অক
৭. সংসার = সম্ + সার          ৮. সঞ্চয় = সম্ + চয়           ৯. উজ্জ্বল = উৎ + জ্বল
১০. চলচ্চিত্র = চলৎ + চিত্র    ১১. মনোরম = মনঃ + রম           ১২. নিঃসন্দেহ = নিঃ + সন্দেহ
১৩. পরীক্ষা = পরি + ঈক্ষা

সমাস (১২টি):
১৪. উপকূল = কূলের সমীপে (অব্যয়ীভাব)          ১৫. দুর্ভিক্ষ = ভিক্ষার অভাব (অব্যয়ীভাব)
১৬. সিংহাসন = সিংহ চিহ্নিত আসন (মধ্যপদলোপী কর্মধারয়)   ১৭. কাজলকালো = কাজলের ন্যায় কালো (উপমান কর্মধারয়)
১৮. মনমাঝি = মন রূপ মাঝি (রূপক কর্মধারয়)       ১৯. রাজপথ = পথের রাজা (ষষ্ঠী তৎপুরুষ)
২০. গায়েহলুদ = গায়ে হলুদ দেওয়া হয় যে অনুষ্ঠানে (অলুক বহুব্রীহি)
২১. দশানন = দশ আনন যার (সংখ্যাবাচক বহুব্রীহি)  ২২. ত্রিফলা = তিন ফলের সমাহার (দ্বিগু)
২৩. চৌরাস্তা = চার রাস্তার সমাহার (দ্বিগু)       ২৪. দম্পতি = জায়া ও পতি (দ্বন্দ্ব)
২৫. আমরণ = মরণ পর্যন্ত (অব্যয়ীভাব)`,
      },
    ],
  },
  d2_english: {
    summary: 'Focus Essay #2 on AI & Automation + solved Reading Comprehension model answers.',
    sections: [
      {
        heading: 'Focus Essay #2: Artificial Intelligence & Automation — Opportunities and Risks',
        body: `Artificial Intelligence (AI) is rapidly shifting from experimental labs into everyday public administration, healthcare, finance, and software engineering. From transformer-based language models to automated fraud detection, AI promises dramatic productivity gains—yet also introduces unprecedented ethical and economic risks.

On the opportunity side, AI accelerates medical diagnostics, optimizes agricultural yields, detects real-time banking anomalies, and empowers smaller developer teams to build scalable e-governance platforms. For a developing nation like Bangladesh, adopting AI in software exports, smart logistics, and citizen services can leapfrog legacy inefficiencies.

However, unmanaged adoption brings acute risks. Routine clerical and entry-level coding tasks face automation pressure, demanding rapid workforce reskilling. Equally concerning are algorithmic bias, AI hallucinations in critical decision-making, deepfake-driven disinformation, and sophisticated AI-assisted cyberattacks.

Therefore, governments must pursue balanced AI governance: embedding data-protection legislation, mandating human-in-the-loop oversight for sensitive public services, and investing in national AI research hubs inside Hi-Tech Parks. Managed responsibly, AI can serve as a force multiplier for inclusive human progress rather than a source of inequality.`,
      },
      {
        heading: 'Comprehension Practice — Paraphrasing Technique',
        body: `Golden Rule for Written Comprehension (10–15 marks):
  1. Read the questions FIRST so you scan the passage with purpose.
  2. Answer in 2–3 crisp sentences using YOUR OWN words (synonyms + restructured clauses)—never copy lines verbatim.
  3. Match the tense of the question (if asked "Why did...", answer in past tense).
  4. Never inject outside facts not supported by the passage.`,
      },
    ],
  },
  d2_gk: {
    summary: '1952–1971 Liberation War milestones & Top 12 Bangladesh Constitution Articles.',
    sections: [
      {
        heading: '1952–1971 Milestones & Key Constitution Articles',
        body: `Key Historical Dates:
• 21 Feb 1952: Language Movement martyrs (Salam, Barkat, Rafiq, Jabbar, Shafiur); UNESCO recognized 21 Feb as International Mother Language Day on 17 Nov 1999.
• 5 Feb 1966: Six-Point Demand declared in Lahore (Magna Carta of Bengalis).
• 7 Mar 1971: Historic speech at Race Course Maidan (UNESCO Memory of the World, 2017).
• 26 Mar 1971: Independence Day | 10 Apr 1971: Mujibnagar Govt formed (sworn in 17 Apr at Baidyanathtala, Meherpur) | 16 Dec 1971: Victory Day.
• Liberation War Sectors: 11 Sectors (Sector 10 = Naval Commando, no fixed land boundary).
• 7 Bir Shreshtha: Mohiuddin Jahangir, Hamidur Rahman, Mostafa Kamal, Ruhul Amin, Matiur Rahman, Munshi Abdur Rouf, Nur Mohammad Sheikh.

Top 12 Bangladesh Constitution Articles (Effective: 16 Dec 1972; 153 Articles, 11 Parts):
• Art 7: Supremacy of the Constitution        • Art 11: Democracy & human rights
• Art 27: Equality before law                 • Art 28: Non-discrimination (religion/race/sex)
• Art 29: Equality of opportunity in public employment
• Art 32: Protection of right to life & personal liberty
• Art 39: Freedom of thought, conscience & speech
• Art 43: Privacy of home & correspondence    • Art 70: Vacation of seat on floor-crossing
• Art 102: Writ jurisdiction of High Court    • Art 118: Election Commission
• Art 137: Public Service Commission (BPSC)`,
      },
    ],
  },

  // =========================================================================
  // DAY 3 — Dec 25: DBMS, Hand-Written SQL & Step-by-Step Normalization
  // =========================================================================
  d3_cse: {
    summary: 'Complete written answers for Normalization (2 full walkthroughs), ER→Relational mapping, ACID/Isolation Levels, B+ Tree indexing, and SQL pointers.',
    sections: [
      {
        heading: '1. Normalization Walkthrough: Unnormalized → 1NF → 2NF → 3NF → BCNF',
        body: `Given: StudentCourse(StuID, StuName, DeptID, DeptHead, {CourseID, CourseTitle, Grade})
FDs: StuID → {StuName, DeptID, DeptHead}; DeptID → DeptHead; CourseID → CourseTitle; (StuID, CourseID) → Grade.

• 1NF (Atomic values — flatten repeating groups):
  StudentCourse(StuID [PK], CourseID [PK], StuName, DeptID, DeptHead, CourseTitle, Grade)
• 2NF (Eliminate Partial Dependencies on part of composite PK):
  - Student(StuID [PK], StuName, DeptID, DeptHead)
  - Course(CourseID [PK], CourseTitle)
  - Enrollment(StuID [PK, FK], CourseID [PK, FK], Grade)
• 3NF (Eliminate Transitive Dependency StuID → DeptID → DeptHead):
  - Department(DeptID [PK], DeptHead)
  - Student(StuID [PK], StuName, DeptID [FK])
  - Course(CourseID [PK], CourseTitle)
  - Enrollment(StuID [PK, FK], CourseID [PK, FK], Grade)
• BCNF Check: Every non-trivial FD (X → Y) has a superkey on the left side → already in BCNF!`,
      },
      {
        heading: '2. ER-to-Relational Mapping Rules (Write Cleanly on Exam!)',
        body: `• Strong Entity → Table with its Primary Key.
• Weak Entity → Table containing parent Strong Entity’s PK (as FK) + Partial Key forming Composite PK.
• 1:1 Relationship → Place FK on the total-participation side (or merge if both total).
• 1:N Relationship → Place PK of the '1' side as FK inside the 'N' (many) side table.
• M:N Relationship → Create a new Bridge/Junction table whose Composite PK = (PK of Entity A, PK of Entity B).
• Multivalued Attribute (e.g., PhoneNumbers) → Create a separate table (Entity_PK, Phone).`,
      },
      {
        heading: '3. ACID, Isolation Levels, B+ Tree & SQL Queries Reference',
        body: `ACID Properties:
  • Atomicity: All-or-nothing execution (rollback on crash via WAL undo log).
  • Consistency: Valid DB state transitions obeying all constraints/triggers.
  • Isolation: Concurrent transactions do not interfere (MVCC / 2-Phase Locking: Growing & Shrinking).
  • Durability: Committed changes survive power loss/crash (WAL redo log).

SQL Isolation Levels vs. Anomalies:
  Level            | Dirty Read | Non-Repeatable | Phantom Read
  -----------------|------------|----------------|-------------
  Read Uncommitted | Possible   | Possible       | Possible
  Read Committed   | Prevented  | Possible       | Possible
  Repeatable Read  | Prevented  | Prevented      | Possible (ANSI)
  Serializable     | Prevented  | Prevented      | Prevented

Why B+ Trees for DB Indexing?
  Internal nodes store only routing keys (high fan-out = shallow tree = fewer disk I/Os), and all data pointers reside in doubly-linked leaf nodes for ultra-fast range scans (BETWEEN, >, <).

(For all 10 exact hand-written SQL queries, see Tab 2 → SQL Queries #1–#10!)`,
      },
    ],
  },
  d3_bangla: {
    summary: '3 complete exam-ready ভাব-সম্প্রসারণ + 1 E→B translation.',
    sections: [
      {
        heading: 'ভাব-সম্প্রসারণ ১: "পরিশ্রম সৌভাগ্যের প্রসূতি"',
        body: `মূলভাব: ভাগ্য কোনো অলৌকিক দান নয়; নিরলস পরিশ্রম ও অধ্যবসায়ের মাধ্যমেই মানুষ জীবনে সফলতা ও সৌভাগ্য অর্জন করে।
সম্প্রসারিত ভাব: পৃথিবীতে কোনো ব্যক্তি বা জাতি বিনা পরিশ্রমে উন্নতির শিখরে পৌঁছাতে পারেনি। অলস ব্যক্তি কেবল ভাগ্যের দোহাই দিয়ে জীবন নষ্ট করে, পক্ষান্তরে পরিশ্রমী মানুষ প্রতিকূলতা জয় করে নিজের ভাগ্য নিজেই গড়ে তোলে। বিজ্ঞান, প্রযুক্তি ও অর্থনীতিতে আজ যারা বিশ্বনেতৃত্ব দিচ্ছে, তাদের প্রতিটি সাফল্যের পেছনে রয়েছে শত বছরের শ্রম, সাধনা ও নিষ্ঠা।
মন্তব্য: তাই অদৃষ্টের ওপর নির্ভর না করে কঠোর পরিশ্রম ও সৃজনশীল কর্মপ্রচেষ্টার মাধ্যমেই ব্যক্তিগত ও জাতীয় সৌভাগ্য নির্মাণ করতে হবে।`,
      },
      {
        heading: 'ভাব-সম্প্রসারণ ২: "দুর্জন বিদ্বান হইলেও পরিত্যাজ্য"',
        body: `মূলভাব: কেবল পুঁথিগত বিদ্যা মানুষকে মহৎ করে না; চরিত্রহীন ও অসৎ বিদ্বান ব্যক্তি সমাজের জন্য কল্যাণের বদলে ক্ষতির কারণ হয়ে দাঁড়ায়।
সম্প্রসারিত ভাব: প্রকৃত শিক্ষার উদ্দেশ্য মানুষের বিবেক, নৈতিকতা ও মানবিকতা জাগ্রত করা। কিন্তু কোনো বিদ্বান ব্যক্তি যদি অসৎ, স্বার্থপর বা দুর্নীতিগ্রস্ত হন, তবে তিনি নিজের মেধাকে সমাজের ক্ষতির কাজে ব্যবহার করেন—যেমন একজন দক্ষ সাইবার অপরাধী প্রযুক্তির জ্ঞান দিয়ে মানুষের সর্বনাশ ঘটায়। সাপের মাথায় মণি থাকলেও যেমন তা বিষধর, তেমনি দুর্জনের বিদ্যাও বিপজ্জনক।
মন্তব্য: অতএব, বিদ্যা অর্জনের পাশাপাশি সচ্চরিত্র ও নৈতিকতা চর্চা করা অপরিহার্য এবং অসৎ বিদ্বানের সঙ্গ সর্বদা পরিহারযোগ্য।`,
      },
      {
        heading: 'ভাব-সম্প্রসারণ ৩ ও অনুবাদ (E→B)',
        body: `ভাব-সম্প্রসারণ ৩ — "শিক্ষাই জাতির মেরুদণ্ড":
মূলভাব: মেরুদণ্ড ছাড়া যেমন দেহ সোজা হয়ে দাঁড়াতে পারে না, তেমনি সুশিক্ষা ছাড়া কোনো জাতি সভ্য ও স্বনির্ভর হতে পারে না।
সম্প্রসারিত ভাব: শিক্ষা মানুষের অন্তর্নিহিত প্রতিভা বিকশিত করে, কুসংস্কার দূর করে এবং দক্ষ মানবসম্পদ তৈরি করে। আধুনিক জ্ঞান-বিজ্ঞান ও প্রযুক্তিভিত্তিক শিক্ষাই একটি দেশকে দারিদ্র্য থেকে মুক্তি দিয়ে সমৃদ্ধির পথে এগিয়ে নেয়।
মন্তব্য: টেকসই উন্নয়নের জন্য সর্বস্তরে মানসম্মত ও কর্মমুখী শিক্ষা নিশ্চিত করা রাষ্ট্রের প্রধান দায়িত্ব।

E→B Translation:
"Strong database governance and transparent procurement are vital for ensuring public trust in government IT projects."
অনুবাদ: "সরকারি তথ্যপ্রযুক্তি প্রকল্পগুলোতে জনগণের আস্থা নিশ্চিত করার জন্য শক্তিশালী ডেটাবেস ব্যবস্থাপনা এবং স্বচ্ছ ক্রয়প্রক্রিয়া অত্যন্ত গুরুত্বপূর্ণ।"`,
      },
    ],
  },
  d3_english: {
    summary: 'Formal Official Letter & Short Report templates + solved B→E translation.',
    sections: [
      {
        heading: 'Formal Application / Official Letter Template (Block Format)',
        body: `25 December 2026

The Managing Director
Bangladesh Hi-Tech Park Authority (BHTPA)
ICT Tower, Agargaon, Dhaka-1207

Subject: Proposal for Implementing Automated Security Auditing Across Park Portals.

Dear Sir/Madam,

With due respect, I would like to draw your kind attention to the growing need for automated vulnerability scanning across public-facing portals hosted within our Software Technology Parks.

As digital investor traffic through the One-Stop Service (OSS) platform expands, periodic manual audits are no longer sufficient to detect emerging OWASP risks such as SQL injection and misconfigured APIs. Deploying an automated CI/CD security pipeline alongside centralized SIEM monitoring will proactively identify threats, reduce downtime, and ensure compliance with ISO/IEC 27001 standards.

I would be grateful if you kindly approve a pilot deployment of this framework at the Kaliakoir Data Center.

Sincerely,
[Your Name]
Assistant Programmer`,
      },
      {
        heading: 'Bangla to English Translation (Day 3 Practice)',
        body: `বাংলা: "অর্থনৈতিক স্থিতিশীলতা বজায় রাখতে মুদ্রাস্ফীতি নিয়ন্ত্রণ এবং রপ্তানি বহুমুখীকরণ অত্যন্ত জরুরি। এক্ষেত্রে রেমিট্যান্স ও তথ্যপ্রযুক্তি সেবা খাত গুরুত্বপূর্ণ ভূমিকা পালন করতে পারে।"

Model English Translation:
"Controlling inflation and diversifying exports are essential for maintaining macroeconomic stability. In this regard, remittances and the information technology services sector can play a vital role."`,
      },
    ],
  },
  d3_gk: {
    summary: 'Bangladesh Economy 2025–26 & Mega Projects quick-revision answers.',
    sections: [
      {
        heading: 'Bangladesh Economy & Mega Infrastructure Key Facts',
        body: `• Largest Single Tax Revenue Source: Value Added Tax (VAT).
• Primary Inflation Index: Consumer Price Index (CPI), published by BBS (Bangladesh Bureau of Statistics).
• Banking & Market Regulators: Bangladesh Bank (Central Bank, est. 16 Dec 1971; previous name: State Bank of Pakistan); BSEC (Stock Market regulator).
• Export Pillars: RMG (~80%+ of merchandise exports), Leather, Jute, Pharmaceuticals, and fast-growing IT/ITES & Freelancing.
• Mega Projects:
  - Padma Multipurpose Bridge: Length 6.15 km, 41 spans (Mawa–Jajira), opened 25 June 2022.
  - Dhaka Metro Rail (MRT Line-6): Uttara North to Motijheel (~20.1 km), elevated electric transit.
  - Karnaphuli Tunnel (Chattogram): South Asia’s first underwater river road tunnel (~3.32 km main tunnel).
  - Matarbari Deep-Sea Port: Maheshkhali, Cox’s Bazar (Bangladesh’s first deep-sea port).
  - Rooppur Nuclear Power Plant: Ishwardi, Pabna (2 × 1,200 MW = 2,400 MW, Russia/Rosatom).`,
      },
    ],
  },

  // =========================================================================
  // DAY 4 — Dec 26: Short C/C++ Coding, OOP, SOLID & Design Patterns
  // =========================================================================
  d4_cse: {
    summary: 'Complete written reference for OOP 4 pillars, SOLID (all 5!), Design Patterns, Pointer Arithmetic traps, and C/C++ memory (malloc vs calloc, struct vs union).',
    sections: [
      {
        heading: '1. Four Pillars of OOP (with 1-Line Examples)',
        body: `1. Encapsulation: Bundling data + methods inside a class and restricting direct access via private/protected modifiers (e.g., private balance with deposit()/withdraw() validation). Global variables violate encapsulation!
2. Inheritance: Deriving a subclass from a superclass to reuse & extend behavior (e.g., SavingsAccount extends BankAccount). Note: Java disallows multiple class inheritance (uses interfaces instead).
3. Polymorphism: Same interface/call behaving differently depending on context — Compile-time (Overloading) vs. Runtime (Virtual method Overriding).
4. Abstraction: Hiding internal implementation complexity while exposing only essential operations (e.g., pure virtual / abstract class Shape::area()).`,
      },
      {
        heading: '2. SOLID Principles & Key GoF Design Patterns',
        body: `SOLID:
  • S — Single Responsibility (SRP): A class should have only one reason to change.
  • O — Open/Closed (OCP): Open for extension, closed for modification.
  • L — Liskov Substitution (LSP): Subclass objects must be substitutable for superclass objects without breaking correctness.
  • I — Interface Segregation (ISP): Prefer small, role-specific interfaces over one fat interface.
  • D — Dependency Inversion (DIP): Depend on abstractions (interfaces), not concrete implementations.

Top 4 Design Patterns:
  • Singleton (Creational): Ensures only 1 instance exists with global access (e.g., DB Connection Pool, Logger).
  • Factory Method (Creational): Delegates object instantiation to subclasses without exposing creation logic.
  • Adapter (Structural): Converts one interface into another expected by clients.
  • Observer (Behavioral): One-to-many event subscription—when Subject changes state, all Observers are notified automatically.`,
      },
      {
        heading: '3. C/C++ Written Traps (Pointers, Memory, Struct vs. Union)',
        body: `• Pointer Increment Trap: *p++ increments the POINTER p (post-increment has higher precedence than *); (*p)++ increments the VALUE pointed to by p.
• malloc() vs. calloc(): malloc(size) allocates uninitialized heap memory (garbage); calloc(n, size) allocates n×size bytes and zero-initializes every byte. Always pair with free(ptr) to prevent memory leaks, then set ptr = NULL to avoid dangling pointers.
• static Local Variable: Initialized once and preserves its value across multiple function calls.
• struct vs. union: struct allocates separate memory for every member (sum + padding); union shares one memory location across all members (size = largest member).

(For all 10 exact hand-written C/C++ functions — Prime, Palindrome, Binary Search, Reverse Linked List, Stack, Fibonacci, Virtual OOP, Bubble Sort — see Tab 2 → C/C++ & OOP Code #1–#10!)`,
      },
    ],
  },
  d4_bangla: {
    summary: 'Essay #3 outline ("সাইবার নিরাপত্তা ও ডিজিটাল অর্থনীতি") + 30 বানান ও বাক্য শুদ্ধি with answers.',
    sections: [
      {
        heading: 'প্রবন্ধ #৩: সাইবার নিরাপত্তা ও ডিজিটাল অর্থনীতি (ক্যাশলেস বাংলাদেশ)',
        body: `১. ভূমিকা: ক্যাশলেস লেনদেন (RTGS, BEFTN, NPSB, MFS, বাংলা QR) বৃদ্ধির সাথে সাথে আর্থিক ও রাষ্ট্রীয় সাইবার নিরাপত্তা এখন জাতীয় নিরাপত্তার অবিচ্ছেদ্য অংশ।
২. প্রধান হুমকি: ফিশিং, র‍্যানসমওয়্যার, SQL ইনজেকশন, ডেটা ফাঁস ও সামাজিক প্রকৌশল (Social Engineering)।
৩. প্রাতিষ্ঠানিক উদ্যোগ: BGD e-GOV CIRT, বাংলাদেশ ব্যাংকের আইসিটি সিকিউরিটি গাইডলাইন ও ব্যাংকগুলোতে SOC/SIEM ব্যবস্থা।
৪. করণীয় ও উপসংহার: টু-ফ্যাক্টর অথেনটিকেশন (2FA), নিয়মিত সিকিউরিটি অডিট, জিরো-ট্রাস্ট আর্কিটেকচার এবং নাগরিক সাইবার সচেতনতা গড়ে তোলা অপরিহার্য।`,
      },
      {
        heading: '৩০টি অতি গুরুত্বপূর্ণ বানান শুদ্ধি ও বাক্য শুদ্ধি (উত্তরসহ)',
        body: `শুদ্ধ বানান (২০টি):
১. পিপীলিকা       ২. সান্ত্বনা        ৩. মুহুর্মুহু        ৪. আকাঙ্ক্ষা        ৫. ন্যূনতম
৬. মধুসূদন        ৭. শ্বশুর          ৮. বুদ্ধিজীবী      ৯. সমীচীন         ১০. মুমূর্ষু
১১. বাল্মীকি       ১২. ব্যুৎপত্তি       ১৩. স্বায়ত্তশাসন     ১৪. অঞ্জলি        ১৫. নিশীথিনী
১৬. ঊর্ধ্ব          ১৭. শিরশ্ছেদ       ১৮. সত্তা           ১৯. অভ্যন্তরীণ     ২০. দুর্বিষহ

বাক্য শুদ্ধি (১০টি — অশুদ্ধ → শুদ্ধ):
২১. সকল ছাত্রগণ উপস্থিত → সকল ছাত্র উপস্থিত (বা ছাত্রগণ উপস্থিত)।
২২. অশ্রুজলে বুক ভেসে গেল → অশ্রুতে বুক ভেসে গেল (অশ্রু = চোখের জল)।
২৩. কেবলমাত্র তুমিই পারবে → কেবল তুমিই পারবে (বা মাত্র তুমিই পারবে)।
২৪. তার সৌজন্যতায় আমি মুগ্ধ → তার সৌজন্যে আমি মুগ্ধ।
২৫. বিদ্যান মূর্খ অপেক্ষা শ্রেষ্ঠ → বিদ্বান মূর্খ অপেক্ষা শ্রেষ্ঠ।
২৬. অন্যায্যভাবে দরিদ্রতা দূর হয় না → দারিদ্র্য (বা দরিদ্রতা — তবে 'দারিদ্র্যতা' ভুল!)।
২৭. সে আরোগ্য লাভ করেছে → সে আরোগ্য হয়েছে (বা রোগমুক্ত হয়েছে)।
২৮. গীতাঞ্জলী রবীন্দ্রনাথের কাব্য → গীতাঞ্জলি রবীন্দ্রনাথের কাব্য।
২৯. আবশ্যকীয় ব্যয়ে কার্পণ্য অনুচিত → আবশ্যক ব্যয়ে কার্পণ্য অনুচিত।
৩০. তিনি স্বপরিবারে এসেছেন → তিনি সপরিবারে এসেছেন।`,
      },
    ],
  },
  d4_english: {
    summary: 'Focus Essay #3 on Cybersecurity in E-Governance + 25 Grammar Correction & Preposition answers.',
    sections: [
      {
        heading: 'Focus Essay #3: Cybersecurity Challenges in E-Governance & Financial Systems',
        body: `As public services and financial transactions migrate online, cybersecurity has evolved from an IT maintenance concern into a core pillar of national sovereignty. From tax portals and national ID databases to interbank switches like RTGS and NPSB, a single breach can erode public trust and trigger severe economic disruption.

Modern adversaries deploy ransomware, phishing, SQL injection, credential stuffing, and supply-chain compromises. Legacy software lacking timely patching, weak password hygiene, and insufficient network segmentation amplify these exposures across public institutions.

Building resilient e-governance demands a defense-in-depth strategy: adopting Zero Trust Architecture, enforcing multi-factor authentication (MFA), securing APIs with parameterized queries and Web Application Firewalls (WAFs), maintaining immutable offline backups, and operating 24/7 Security Operations Centers (SOC) coordinated with BGD e-GOV CIRT.

Ultimately, technology alone is insufficient without continuous employee awareness training and strict adherence to ISO/IEC 27001 standards. Proactive cyber resilience is the true foundation of trustworthy digital governance.`,
      },
      {
        heading: '25 High-Frequency Grammar Corrections & Appropriate Prepositions',
        body: `Grammar Corrections (10):
1. One of my friends IS (not are) a programmer.
2. Neither the manager nor the developers WERE (agrees with nearer plural) present.
3. She prefers Python TO (not than) Java.
4. He has been working at BHTPA FOR (duration) three years / SINCE (point) 2023.
5. Scarcely had the server restarted WHEN (not than) the traffic surged.
6. No sooner had he logged in THAN (not when) the alert fired.
7. Discuss the issue (NO 'about' after discuss).
8. The committee HAS reached its unanimous decision.
9. If I WERE (subjunctive) the administrator, I would enable MFA.
10. Ten kilometers IS (single unit) a long distance to walk.

Appropriate Prepositions (15):
11. accused OF         12. comply WITH       13. vulnerable TO
14. consist OF         15. abstain FROM      16. adhere TO
17. immune TO          18. proficient IN     19. cope WITH
20. deprived OF        21. rely ON           22. abide BY
23. susceptible TO     24. compatible WITH   25. responsible FOR`,
      },
    ],
  },
  d4_gk: {
    summary: 'UN Main Organs, Specialized Agency Headquarters & Regional Blocs cheat table.',
    sections: [
      {
        heading: 'International Organizations & Headquarters Master Table',
        body: `United Nations (Est. 24 Oct 1945; Bangladesh joined 17 Sep 1974 — 136th member):
• UN HQ, Security Council, UNDP, UNICEF: New York, USA
• ICJ (International Court of Justice): The Hague, Netherlands (only main UN organ outside NY!)
• WHO, WTO, ILO, ITU, WIPO, UNHCR, WMO: Geneva, Switzerland
• UNESCO: Paris, France | FAO & WFP: Rome, Italy | IAEA & UNIDO: Vienna, Austria
• World Bank & IMF: Washington D.C., USA | UNEP: Nairobi, Kenya | IMO: London, UK

Regional & Global Blocs:
• BIMSTEC: HQ Dhaka, Bangladesh (7 members: BD, Bhutan, India, Myanmar, Nepal, Sri Lanka, Thailand)
• SAARC: HQ Kathmandu, Nepal (8 members; founded 8 Dec 1985 in Dhaka)
• ASEAN: HQ Jakarta, Indonesia | EU & NATO: Brussels, Belgium
• OIC: HQ Jeddah, Saudi Arabia | ADB: Manila, Philippines | AIIB: Beijing, China
• BRICS: Expanded bloc originally Brazil, Russia, India, China, South Africa (+ Egypt, Ethiopia, Iran, UAE, Indonesia).`,
      },
    ],
  },

  // =========================================================================
  // DAY 5 — Dec 27: Computer Networks, Subnetting & Protocol Diagrams
  // =========================================================================
  d5_cse: {
    summary: '4 solved IPv4 CIDR subnetting tables, TCP 3-Way Handshake diagram, Routing Protocols (RIP/OSPF/BGP), ARP vs NDP, TLS & HTTP Status Codes.',
    sections: [
      {
        heading: '1. Four Solved IPv4 CIDR Subnetting Drills (Memorize Block Sizes!)',
        body: `Quick Block-Size Anchor: /25=128 (126 hosts) | /26=64 (62) | /27=32 (30) | /28=16 (14) | /29=8 (6) | /30=4 (2)

• Drill 1 — 192.168.10.0/24 split into 4 subnets (/26, mask 255.255.255.192, 62 usable each):
  .0–.63 | .64–.127 | .128–.191 | .192–.255
• Drill 2 — Host 192.168.50.137/27 (block 32 → multiples 0,32,64,96,128,160):
  Network: 192.168.50.128 | Usable: .129–.158 | Broadcast: 192.168.50.159
• Drill 3 — Host 172.16.45.200/20 (3rd octet mask = 240, block 16 → 0,16,32,48):
  Network: 172.16.32.0 | Broadcast: 172.16.47.255
• Drill 4 — Smallest CIDR for 110 usable hosts:
  /26 gives 62 (too small) → /25 gives 2^7 - 2 = 126 usable hosts (Mask: 255.255.255.128).`,
      },
      {
        heading: '2. TCP 3-Way Handshake Diagram & Routing Protocols',
        body: `TCP Connection Setup (3-Way Handshake):
  Client ----[ SYN (seq = x) ]------------------> Server
  Client <--[ SYN-ACK (seq = y, ack = x+1) ]----- Server
  Client ----[ ACK (ack = y+1) ]----------------> Server   [Connection ESTABLISHED]
  (Teardown uses 4-way FIN/ACK exchange.)

Routing Protocols Comparison:
  • RIP (Routing Information Protocol): Distance-Vector (Bellman-Ford), metric = Hop Count (max 15; 16 = unreachable), UDP 520.
  • OSPF (Open Shortest Path First): Link-State (Dijkstra SPF), metric = Cost (based on bandwidth), fast convergence, IGP.
  • BGP (Border Gateway Protocol): Path-Vector, Exterior Gateway Protocol (between Autonomous Systems), TCP port 179.`,
      },
      {
        heading: '3. DNS, ARP vs. NDP, HTTPS/TLS & Must-Know HTTP Status Codes',
        body: `• ARP vs. NDP: IPv4 uses ARP (broadcast) to map IP → MAC; IPv6 replaces ARP with NDP (Neighbor Discovery Protocol over ICMPv6 multicast).
• DNS Records: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), PTR (reverse IP→name), NS (nameserver).
• Diagnostic Clue: Can ping IP (8.8.8.8) but cannot browse domain → DNS failure (test with nslookup/dig). Ping works but service down → test port with telnet/nc or netstat/ss.
• HTTP Methods: GET (read, idempotent), POST (create, NOT idempotent), PUT (full update, idempotent), PATCH (partial update), DELETE (remove, idempotent).
• HTTP Status Codes: 200 OK | 201 Created | 202 Accepted | 301 Permanent Redirect | 400 Bad Request | 401 Unauthorized (AuthN failed) | 403 Forbidden (AuthZ denied) | 404 Not Found | 429 Too Many Requests (Rate Limit) | 500 Internal Server Error | 502 Bad Gateway | 503 Service Unavailable.`,
      },
    ],
  },
  d5_bangla: {
    summary: '2 model সারমর্ম/সারসংক্ষেপ + 1 solved E→B translation.',
    sections: [
      {
        heading: 'সারসংক্ষেপ ১ ও ২ (আদর্শ ১/৩ দৈর্ঘ্য)',
        body: `সারসংক্ষেপ ১ (বিষয়: সময়ের মূল্য):
"জীবনে সফলতার মূল চাবিকাঠি হলো সময়ের সদ্ব্যবহার। যে ব্যক্তি প্রতিটি মুহূর্তকে সঠিকভাবে কাজে লাগায়, সেই উন্নতির শিখরে পৌঁছায়; আর সময়ের অপচয়কারীরা চিরকাল পশ্চাৎপদ থেকে যায়।"

সারসংক্ষেপ ২ (বিষয়: বই ও জ্ঞানের শক্তি):
"মানবসভ্যতার চিরন্তন জ্ঞানভাণ্ডার সংরক্ষিত থাকে বইয়ের পাতায়। নিয়মিত পাঠাভ্যাস মানুষের দৃষ্টিভঙ্গি প্রসারিত করে, কুসংস্কার দূর করে এবং মননশীল ও আলোকিত সমাজ গঠনে সহায়ক হয়।"`,
      },
      {
        heading: 'ইংরেজি থেকে বাংলা অনুবাদ (Day 5 Practice)',
        body: `English: "High-speed broadband connectivity and reliable cloud data centers form the backbone of modern e-commerce and remote software engineering."

আদর্শ বাংলা অনুবাদ:
"উচ্চগতির ব্রডব্যান্ড সংযোগ এবং নির্ভরযোগ্য ক্লাউড ডেটা সেন্টার আধুনিক ই-কমার্স ও রিমোট সফটওয়্যার ইঞ্জিনিয়ারিংয়ের মূল ভিত্তি (মেরুদণ্ড) গঠন করে।"`,
      },
    ],
  },
  d5_english: {
    summary: '2 solved Precis examples (with Titles & exact ~1/3 word counts) + 1 B→E translation.',
    sections: [
      {
        heading: 'Precis Practice 1 & 2 (Strict 1/3rd Rule)',
        body: `Precis 1 — Title: Value of Cyber Hygiene in Organizations
Original (~90 words): Explains how employee passwords, timely patching, and phishing awareness matter as much as expensive firewalls.
Model Precis:
"While enterprises invest heavily in perimeter firewalls, human error remains the leading cause of data breaches. Enforcing multi-factor authentication, timely software updates, and regular staff awareness training is therefore essential for strong organizational cybersecurity." (34 words)

Precis 2 — Title: Cloud Computing for Public Services
Model Precis:
"Cloud computing enables public institutions to scale digital services rapidly without heavy upfront hardware investments. However, agencies must adopt strict encryption, data-residency policies, and vendor-exit strategies to safeguard citizen records." (31 words)`,
      },
      {
        heading: 'Bangla to English Translation (Day 5 Practice)',
        body: `বাংলা: "একটি দক্ষ সাইবার নিরাপত্তা কাঠামো গড়ে তুলতে হলে কেবল আধুনিক সফটওয়্যার কিনলেই চলবে না, বরং কর্মকর্তা-কর্মচারীদের নিয়মিত প্রশিক্ষণের ব্যবস্থাও করতে হবে।"

Model English Translation:
"To build an effective cybersecurity framework, merely purchasing modern software is not enough; organizations must also arrange regular training for their officers and employees."`,
      },
    ],
  },
  d5_gk: {
    summary: '2025–2026 Current Affairs & ICT-flavored GK shortlist.',
    sections: [
      {
        heading: 'High-Yield 2025–2026 Current Affairs & Tech GK',
        body: `• Bangladesh 2024–2026 Governance: July–August 2024 Mass Uprising; Interim Government reforms (Constitutional, Electoral, Banking, Judiciary & Anti-Corruption commissions); 13th National Parliamentary Election (2026).
• Bangladesh Digital Initiatives: "One Citizen, One ID" collaboration with Estonia; Bangla QR (national EMVCo interoperable QR); Binimoy (IDTP); BGD e-GOV CIRT under BCC.
• Global AI & Tech 2025–2026: Transformer LLMs (GPT, Gemini, Claude, Alibaba’s Qwen, Llama); Model Context Protocol (MCP using JSON-RPC 2.0); Agentic AI & RAG vector databases (Pinecone, pgvector); ISO 20022 global SWIFT migration.
• Global Quick Facts (Recently Tested!):
  - Planet with most moons: Saturn.
  - Country with most time zones (incl. overseas territories): France (12).
  - Country with no official capital city: Nauru.
  - Contactless payment tech: NFC (Near Field Communication).`,
      },
    ],
  },
};
