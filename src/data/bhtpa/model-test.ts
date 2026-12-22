import { SubjectKey } from './study-plan';

export interface ModelQuestion {
  id: string;
  number: string;
  section: SubjectKey;
  marks: number;
  title: string;
  prompt: string;
  rubric: string;
  modelAnswer: string;
}

export interface ModelSection {
  key: SubjectKey;
  title: string;
  totalMarks: number;
  recommendedMinutes: number;
  instructions: string;
  questions: ModelQuestion[];
}

export const MODEL_TEST_META = {
  title: 'BHTPA Assistant Programmer (Grade-9) — Full Written Model Test',
  totalMarks: 170,
  defaultMinutes: 180,
  fastMinutes: 150,
  top8Benchmark: 124,
  passFloor: 85,
  fallbackNote:
    'Built for the 170-mark circular pattern (Bangla 45 + English 45 + CSE 50 + GK 30). If your exam paper turns out to be 100 marks / 90 mins, apply the exact same answers in tighter bullet form.',
};

export const MODEL_TEST_SECTIONS: ModelSection[] = [
  {
    key: 'bangla',
    title: 'Section A — বাংলা লিখিত (Bangla Written)',
    totalMarks: 45,
    recommendedMinutes: 45,
    instructions: 'সব প্রশ্নের উত্তর দিতে হবে। প্রবন্ধে উপশিরোনাম ও প্রাসঙ্গিক তথ্য ব্যবহার করুন।',
    questions: [
      {
        id: 'mt_b1',
        number: 'Q1',
        section: 'bangla',
        marks: 15,
        title: 'প্রবন্ধ / ফোকাস রাইটিং (Focus Essay)',
        prompt:
          'যেকোনো একটি বিষয়ে প্রবন্ধ লিখুন (২৫০–৩৫০ শব্দ):\n(ক) বাংলাদেশের তথ্যপ্রযুক্তি খাতের বিকাশে হাই-টেক পার্কের ভূমিকা ও সম্ভাবনা\nঅথবা\n(খ) কৃত্রিম বুদ্ধিমত্তা (AI): চতুর্থ শিল্পবিপ্লবের সম্ভাবনা ও সাইবার ঝুঁকি',
        rubric: 'ভূমিকা ও মূলভাব (৩) + তথ্যভিত্তিক মূল আলোচনা ও উপশিরোনাম (৭) + চ্যালেঞ্জ ও করণীয় (৩) + শুদ্ধ বানান ও উপসংহার (২)।',
        modelAnswer: `আদর্শ কাঠামো — (ক) বাংলাদেশের তথ্যপ্রযুক্তি খাতের বিকাশে হাই-টেক পার্কের ভূমিকা ও সম্ভাবনা:

১. ভূমিকা: তৈরি পোশাক (RMG) নির্ভর রপ্তানি কাঠামো থেকে বেরিয়ে জ্ঞানভিত্তিক ডিজিটাল অর্থনীতি গড়তে তথ্যপ্রযুক্তি (IT/ITES) খাত বাংলাদেশের অন্যতম সম্ভাবনাময় শক্তি। এই লক্ষ্য বাস্তবায়নে বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ (BHTPA) মূল অনুঘটক হিসেবে কাজ করছে।

২. প্রাতিষ্ঠানিক ভিত্তি ও অবকাঠামো: ‘বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ আইন, ২০১০’-এর অধীনে প্রতিষ্ঠিত BHTPA সারা দেশে হাই-টেক পার্ক, সফটওয়্যার টেকনোলজি পার্ক (STP) এবং আইটি ট্রেনিং ও ইনকিউবেশন সেন্টার গড়ে তুলছে। গাজীপুরের কালিয়াকৈর হাই-টেক সিটি (যেখানে টিয়ার-৪ ন্যাশনাল ডেটা সেন্টার অবস্থিত), যশোর সফটওয়্যার টেকনোলজি পার্ক, ঢাকার জনতা টাওয়ার STP, সিলেট ইলেকট্রনিক সিটি ও রাজশাহী হাই-টেক পার্ক উল্লেখযোগ্য।

৩. অর্থনৈতিক অবদান ও বিনিয়োগ সুবিধা: বিনিয়োগকারীদের জন্য ওয়ান-স্টপ সার্ভিস (OSS), কর অবকাশ (Tax Holiday), শুল্কমুক্ত যন্ত্রপাতি আমদানি এবং স্টার্টআপ সহায়তার মাধ্যমে দেশি-বিদেশি সফটওয়্যার ও হার্ডওয়্যার প্রতিষ্ঠান আকর্ষণ করা হচ্ছে। এতে শিক্ষিত তরুণদের কর্মসংস্থান ও ফ্রিল্যান্সিং/সফটওয়্যার রপ্তানি বৃদ্ধি পাচ্ছে।

৪. প্রধান চ্যালেঞ্জ: (ক) শিল্পখাতের চাহিদা অনুযায়ী এআই, ক্লাউড ও সাইবার নিরাপত্তায় দক্ষ জনবলের ঘাটতি, (খ) মেধাপাচার (Brain Drain), (গ) নিরবচ্ছিন্ন উচ্চগতির ইন্টারনেট ও বিদ্যুতের ব্যয়, এবং (ঘ) আন্তর্জাতিক পেমেন্ট ও স্টার্টআপ ফান্ডিংয়ের সীমাবদ্ধতা।

৫. করণীয় ও উপসংহার: বিশ্ববিদ্যালয়-ইন্ডাস্ট্রি যৌথ গবেষণাগার স্থাপন, দক্ষতাভিত্তিক প্রশিক্ষণ, ডেটা সুরক্ষা ও সাইবার অবকাঠামো শক্তিশালী করা গেলে হাই-টেক পার্কসমূহ অদূর ভবিষ্যতে বাংলাদেশের রপ্তানি আয়ের দ্বিতীয় বৃহত্তম উৎসে পরিণত হবে।`,
      },
      {
        id: 'mt_b2',
        number: 'Q2',
        section: 'bangla',
        marks: 10,
        title: 'অনুবাদ (English to Bangla Translation)',
        prompt:
          'বাংলায় অনুবাদ করুন:\n"Digital transformation is no longer a luxury for developing economies; it is a prerequisite for transparent governance and global competitiveness. However, building modern infrastructure alone is not enough. Without skilled human resources and robust cybersecurity safeguards, digital platforms remain vulnerable to disruption and public distrust."',
        rubric: 'সাবলীল ও স্বাভাবিক বাংলা বাক্যগঠন (৬) + অর্থের যথার্থতা ও পারিভাষিক শব্দচয়ন (৪)।',
        modelAnswer: `আদর্শ বাংলা অনুবাদ:
"উন্নয়নশীল অর্থনীতির জন্য ডিজিটাল রূপান্তর আর কোনো বিলাসিতা নয়; বরং এটি স্বচ্ছ সুশাসন ও বৈশ্বিক প্রতিযোগিতায় টিকে থাকার পূর্বশর্ত। তবে কেবল আধুনিক অবকাঠামো নির্মাণই যথেষ্ট নয়। দক্ষ মানবসম্পদ এবং শক্তিশালী সাইবার নিরাপত্তা ব্যবস্থা ছাড়া ডিজিটাল প্ল্যাটফর্মগুলো বিঘ্ন ও জনআস্থার সংকটের ঝুঁকিতে থেকে যায়।"`,
      },
      {
        id: 'mt_b3',
        number: 'Q3',
        section: 'bangla',
        marks: 10,
        title: 'ভাব-সম্প্রসারণ (Amplification)',
        prompt: 'ভাব-সম্প্রসারণ করুন: "জ্ঞানের আলোকে যে জাতি জাগ্রত নয়, সে জাতি কখনো প্রকৃত উন্নতি লাভ করতে পারে না।"',
        rubric: 'মূলভাব (২) + যৌক্তিক ও প্রাঞ্জল সম্প্রসারণ (৬) + মন্তব্য ও বানান শুদ্ধতা (২)।',
        modelAnswer: `মূলভাব: কেবল প্রাকৃতিক সম্পদ বা জনসংখ্যা কোনো জাতিকে সমৃদ্ধ করতে পারে না; প্রকৃত উন্নতির প্রধান চালিকাশক্তি হলো আধুনিক জ্ঞান, বিজ্ঞান ও প্রযুক্তিতে দক্ষ মানবসম্পদ।

সম্প্রসারিত ভাব: পৃথিবীর ইতিহাসে যেসব দেশ আজ উন্নতির শিখরে পৌঁছেছে—যেমন জাপান, দক্ষিণ কোরিয়া বা সিঙ্গাপুর—তাদের অনেকেরই পর্যাপ্ত প্রাকৃতিক সম্পদ ছিল না। তারা শিক্ষাব্যবস্থা, গবেষণা এবং প্রযুক্তিগত উদ্ভাবনে বিনিয়োগ করে নিজেদের মানবসম্পদকে জ্ঞানের আলোকে সমৃদ্ধ করেছে। বর্তমান চতুর্থ শিল্পবিপ্লবের যুগে কৃত্রিম বুদ্ধিমত্তা, তথ্যপ্রযুক্তি ও ডেটা বিজ্ঞানে পিছিয়ে থাকা কোনো জাতির পক্ষে অর্থনৈতিকভাবে স্বনির্ভর হওয়া অসম্ভব। অজ্ঞতা ও কুসংস্কার জাতিকে পরনির্ভরশীল করে তোলে, পক্ষান্তরে বিজ্ঞানমনস্ক শিক্ষা সৃজনশীলতা ও আত্মমর্যাদা জাগ্রত করে।

মন্তব্য: তাই টেকসই জাতীয় অগ্রগতির জন্য মানসম্মত শিক্ষা, কারিগরি দক্ষতা ও গবেষণার প্রসার ঘটিয়ে পুরো জাতিকে জ্ঞানের আলোকে আলোকিত করা অপরিহার্য।`,
      },
      {
        id: 'mt_b4',
        number: 'Q4',
        section: 'bangla',
        marks: 10,
        title: 'বাংলা ব্যাকরণ ও শুদ্ধি (Short Written Grammar)',
        prompt:
          'নিচের প্রতিটি অংশের উত্তর লিখুন (২ × ৫ = ১০):\n(ক) সন্ধি বিচ্ছেদ করুন: বিদ্যালয়, নাবিক\n(খ) ব্যাসবাক্যসহ সমাস নির্ণয় করুন: উপকূল, সিংহাসন\n(গ) শুদ্ধ বানান লিখুন: পিপিলিকা, স্বান্তনা\n(ঘ) এক কথায় প্রকাশ করুন: যা দমন করা কষ্টকর; একই মাতার উদরে জাত\n(ঙ) অর্থসহ বাক্য রচনা করুন (বাগধারা): ডুমুরের ফুল, শাঁখের করাত',
        rubric: 'প্রতিটি সঠিক উপ-উত্তরের জন্য ১ নম্বর করে মোট ১০ নম্বর।',
        modelAnswer: `(ক) সন্ধি বিচ্ছেদ:
• বিদ্যালয় = বিদ্যা + আলয়
• নাবিক = নৌ + ইক

(খ) সমাস:
• উপকূল = কূলের সমীপে (অব্যয়ীভাব সমাস)
• সিংহাসন = সিংহ চিহ্নিত আসন (মধ্যপদলোপী কর্মধারয় সমাস)

(গ) শুদ্ধ বানান:
• পিপীলিকা
• সান্ত্বনা

(ঘ) এক কথায় প্রকাশ:
• যা দমন করা কষ্টকর = দুর্দমনীয়
• একই মাতার উদরে জাত = সহোদর

(ঙ) বাগধারা:
• ডুমুরের ফুল (অদৃশ্য বস্তু / বিরল দর্শন): চাকরির ব্যস্ততায় আজকাল বন্ধুর সাথে দেখা হওয়া যেন ডুমুরের ফুল হয়ে দাঁড়িয়েছে।
• শাঁখের করাত (উভয় সংকট): অতিরিক্ত ব্যয় আর স্বল্প আয়ের মাঝে সাধারণ মানুষের অবস্থা এখন শাঁখের করাতের মতো।`,
      },
    ],
  },
  {
    key: 'english',
    title: 'Section B — English Written',
    totalMarks: 45,
    recommendedMinutes: 45,
    instructions: 'Answer all questions in clear, concise, and grammatically accurate English.',
    questions: [
      {
        id: 'mt_e1',
        number: 'Q5',
        section: 'english',
        marks: 15,
        title: 'Focus Writing / Essay (250–350 Words)',
        prompt:
          'Write a structured essay on ANY ONE topic:\n(a) Role of Hi-Tech Parks and IT Exports in Building a Knowledge Economy in Bangladesh\nOR\n(b) Cybersecurity Resilience in E-Governance: Challenges and Policy Priorities',
        rubric: 'Clear thesis & structure (3) + Relevant Bangladesh/IT facts (6) + Challenges & actionable recommendations (4) + Grammar & vocabulary accuracy (2).',
        modelAnswer: `Model Outline & Key Paragraphs — (a) Hi-Tech Parks and IT Exports in Bangladesh:

Introduction: While Ready-Made Garments (RMG) have long anchored Bangladesh’s export earnings, sustainable economic growth requires diversifying into high-value knowledge industries. Information Technology and IT-Enabled Services (IT/ITES), catalyzed by the Bangladesh Hi-Tech Park Authority (BHTPA), offer the most viable path toward a resilient knowledge economy.

Infrastructure & Ecosystem Growth: Established under the BHTPA Act of 2010, the authority has developed flagship hubs including Kaliakoir Hi-Tech City (home to the Tier-IV National Data Center), Jashore Software Technology Park, Janata Tower STP, and regional IT incubation centers. Incentives such as One-Stop Service (OSS), tax holidays, and duty-free hardware imports lower entry barriers for domestic startups and global investors alike.

Key Challenges: Despite rapid physical expansion, four structural bottlenecks remain: (1) an industry-academia skills gap in AI, cloud architecture, and cybersecurity; (2) brain drain of senior engineers; (3) friction in cross-border digital payments and venture financing; and (4) inconsistent power and high-bandwidth affordability outside Dhaka.

Way Forward & Conclusion: To convert infrastructure into billion-dollar export growth, policymakers must align university curricula with emerging technologies, strengthen IP protection and cyber resilience, streamline international payment channels, and incentivize R&D collaborations inside Hi-Tech Parks. With targeted execution, Bangladesh’s IT ecosystem can become its next major economic engine.`,
      },
      {
        id: 'mt_e2',
        number: 'Q6',
        section: 'english',
        marks: 10,
        title: 'Translation (Bangla to English)',
        prompt:
          'Translate into natural English:\n"বর্তমান বিশ্ব দ্রুত কৃত্রিম বুদ্ধিমত্তা ও ক্লাউড প্রযুক্তির দিকে এগিয়ে যাচ্ছে। বাংলাদেশ যদি তার বিশাল তরুণ জনগোষ্ঠীকে আধুনিক প্রোগ্রামিং ও তথ্যনিরাপত্তায় দক্ষ করে তুলতে পারে, তবে বৈশ্বিক সফটওয়্যার বাজারে আমাদের অবস্থান আরও সুদৃঢ় হবে। এজন্য সরকারি ও বেসরকারি খাতের সমন্বিত উদ্যোগ একান্ত প্রয়োজন।"',
        rubric: 'Accurate meaning & tense control (6) + Natural sentence flow & diction (4).',
        modelAnswer: `Model English Translation:
"Today’s world is advancing rapidly toward artificial intelligence and cloud technologies. If Bangladesh can equip its vast youth population with skills in modern programming and information security, our position in the global software market will grow significantly stronger. Achieving this requires coordinated initiatives between the public and private sectors."`,
      },
      {
        id: 'mt_e3',
        number: 'Q7',
        section: 'english',
        marks: 10,
        title: 'Precis Writing (with Suitable Title)',
        prompt:
          'Write a precis (roughly one-third length) with a suitable title:\n"Open-source software has fundamentally transformed how governments build digital public infrastructure. Rather than remaining locked into expensive proprietary vendor contracts, public agencies can inspect, audit, and customize open-source platforms to match local regulatory requirements. This transparency not only reduces licensing costs over the long run, but also strengthens national cybersecurity because thousands of independent experts can identify and patch vulnerabilities quickly. Nevertheless, adopting open-source systems requires sustained investment in in-house engineering talent so that agencies can maintain and evolve their platforms responsibly." (~95 words)',
        rubric: 'Appropriate Title (2) + Core ideas captured without copying/fluff (5) + Strict ~1/3 length (~30–35 words) & clean grammar (3).',
        modelAnswer: `Title: Open-Source Software in Digital Governance

Open-source software empowers governments to avoid vendor lock-in, reduce long-term licensing costs, and improve cybersecurity through transparent community auditing. However, sustainable adoption requires investing in skilled in-house engineers to maintain these public platforms effectively. (35 words)`,
      },
      {
        id: 'mt_e4',
        number: 'Q8',
        section: 'english',
        marks: 10,
        title: 'Grammar Correction, Prepositions & Idioms',
        prompt:
          '(a) Correct the sentences (1×4 = 4):\n  1. Neither the server nor the clients was responding.\n  2. She prefers coding than debugging.\n  3. One of my colleague have joined BHTPA.\n  4. He has been working here since five years.\n(b) Fill in appropriate prepositions (1×3 = 3):\n  5. The system must comply ___ ISO 27001 standards.\n  6. The hacker was accused ___ unauthorized data access.\n  7. Legacy routers are vulnerable ___ DDoS attacks.\n(c) Make meaningful sentences with idioms (1.5×2 = 3):\n  8. In the long run   9. Cutting edge',
        rubric: 'Exact grammatical corrections (4) + Exact prepositions (3) + Context-clear idiom sentences (3).',
        modelAnswer: `(a) Corrected Sentences:
1. Neither the server nor the clients WERE responding. (Verb agrees with nearer subject "clients".)
2. She prefers coding TO debugging. ("prefer X to Y")
3. One of my COLLEAGUES HAS joined BHTPA. ("One of + plural noun + singular verb")
4. He has been working here FOR five years. ("for" = duration, "since" = starting point)

(b) Appropriate Prepositions:
5. with ("comply with")
6. of ("accused of")
7. to ("vulnerable to")

(c) Idioms in Sentences:
8. Investing in clean software architecture saves significant maintenance costs in the long run.
9. The new Hi-Tech Park incubation lab equips local startups with cutting-edge AI computing infrastructure.`,
      },
    ],
  },
  {
    key: 'cse',
    title: 'Section C — CSE Technical (BUET Written Pattern)',
    totalMarks: 50,
    recommendedMinutes: 65,
    instructions: 'Answer all 8 questions. Use comparison tables, clean diagrams, proper SQL syntax, and complexity notes where applicable.',
    questions: [
      {
        id: 'mt_c1',
        number: 'Q9',
        section: 'cse',
        marks: 7,
        title: 'Cyber Security & Cryptography (2019 Core Focus)',
        prompt:
          '(a) Write 5 differences between Symmetric and Asymmetric Cryptography in a table with examples. (3)\n(b) Explain Two-Factor Authentication (2FA) with 2 real-world examples. (2)\n(c) What is SQL Injection and what is the primary code-level defense against it? (2)',
        rubric: '5 accurate table rows + examples (3) + Clear 2FA definition & 2 real examples (2) + SQLi explanation & Parameterized Queries (2).',
        modelAnswer: `(a) Symmetric vs. Asymmetric Cryptography:
• Keys: Single shared key vs. Public + Private key pair.
• Speed: Very fast (bulk data) vs. Slower (key exchange/signing).
• Key Size: 128–256 bits vs. 2048–4096 bits (RSA) / 256-bit (ECC).
• Security Services: Confidentiality only vs. Confidentiality + Authentication + Non-repudiation.
• Examples: AES, DES, 3DES vs. RSA, ECC, Diffie-Hellman.

(b) 2FA combines two distinct authentication factors from: Knowledge (password/PIN), Possession (smart card/phone OTP), and Inherence (fingerprint/FaceID). Real examples: (1) ATM cash withdrawal (Debit Card [possession] + PIN [knowledge]); (2) Bank internet login (Password [knowledge] + Time-based OTP / Authenticator app [possession]).

(c) SQL Injection inserts malicious SQL payloads (e.g., ' OR '1'='1) into untrusted input fields to manipulate backend database queries. Primary defense: Parameterized Queries (Prepared Statements), which strictly separate SQL query structure from user data.`,
      },
      {
        id: 'mt_c2',
        number: 'Q10',
        section: 'cse',
        marks: 7,
        title: 'AI, Machine Learning, A* Search & Modern LLMs',
        prompt:
          '(a) Distinguish between Supervised and Unsupervised Learning and list 5 accurate algorithms for each. (3)\n(b) Write the A* evaluation function f(n) and explain why heuristic admissibility guarantees optimality. (2)\n(c) Briefly define LLM Hallucination and how RAG helps mitigate it. (2)',
        rubric: 'Accurate Supervised/Unsupervised split — KNN in Supervised, K-Means in Unsupervised! (3) + f(n)=g(n)+h(n) & h(n)<=h*(n) (2) + Hallucination & RAG (2).',
        modelAnswer: `(a) Supervised vs. Unsupervised Learning:
• Supervised learns from labeled (X, y) data to predict classes/values. 5 Algorithms: Linear Regression, Logistic Regression, Decision Tree, Random Forest, Support Vector Machine (SVM), K-Nearest Neighbors (KNN), Naive Bayes.
• Unsupervised finds hidden structure in unlabeled (X) data (clustering/reduction). 5 Algorithms: K-Means, Hierarchical Clustering, DBSCAN, Principal Component Analysis (PCA), Apriori.

(b) A* Search evaluates f(n) = g(n) + h(n), where g(n) is the exact path cost from start to node n and h(n) is the estimated heuristic cost from n to the goal. If h(n) is admissible—meaning 0 <= h(n) <= h*(n) (never overestimates the true remaining cost)—A* is guaranteed to find the optimal lowest-cost path.

(c) LLM Hallucination is when a generative AI produces a confident, plausible-sounding but factually false output. RAG (Retrieval-Augmented Generation) reduces hallucinations by retrieving verified external documents from a vector database and grounding the LLM's response in those retrieved facts.`,
      },
      {
        id: 'mt_c3',
        number: 'Q11',
        section: 'cse',
        marks: 7,
        title: 'Hand-Written SQL Queries & DDL vs. DML',
        prompt:
          'Given tables: Employees(emp_id, name, dept_id, salary) and Departments(dept_id, dept_name).\n(a) Write an SQL query to find the second highest distinct salary. (2)\n(b) Write an SQL query to list dept_name and average salary for departments whose average salary exceeds 50,000. (2)\n(c) Write an SQL query to list departments that have NO employees. (1.5)\n(d) State the key differences among DELETE, TRUNCATE, and DROP. (1.5)',
        rubric: 'Correct ANSI SQL syntax for all 3 queries (5.5) + Accurate DDL/DML/WHERE/structure distinction (1.5).',
        modelAnswer: `(a) Second Highest Distinct Salary:
SELECT MAX(salary) AS second_highest
FROM Employees
WHERE salary < (SELECT MAX(salary) FROM Employees);

(b) Departments with Avg Salary > 50,000:
SELECT d.dept_name, AVG(e.salary) AS avg_salary
FROM Departments d
INNER JOIN Employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_name
HAVING AVG(e.salary) > 50000;

(c) Departments with Zero Employees:
SELECT d.dept_name
FROM Departments d
LEFT JOIN Employees e ON d.dept_id = e.dept_id
WHERE e.emp_id IS NULL;

(d) DELETE (DML) removes rows selectively using WHERE, logs row-by-row, and preserves structure. TRUNCATE (DDL) removes all rows rapidly without WHERE while preserving table structure. DROP (DDL) permanently deletes both all rows and the table schema.`,
      },
      {
        id: 'mt_c4',
        number: 'Q12',
        section: 'cse',
        marks: 6,
        title: 'Database Normalization (1NF → 2NF → 3NF)',
        prompt:
          'Normalize the following relation up to 3NF, clearly showing Primary Keys (PK) and Foreign Keys (FK) at each step:\nProjectLog(EmpID, EmpName, DeptID, DeptName, ProjID, ProjTitle, HoursWorked)\nFunctional Dependencies: EmpID → {EmpName, DeptID, DeptName}; DeptID → DeptName; ProjID → ProjTitle; (EmpID, ProjID) → HoursWorked.',
        rubric: 'Composite PK identification & 1NF statement (1) + Correct 2NF partial-dependency removal (2.5) + Correct 3NF transitive-dependency removal (2.5).',
        modelAnswer: `Step 1 — 1NF: All attributes are atomic. Composite Primary Key = (EmpID, ProjID).

Step 2 — 2NF (Eliminate Partial Dependencies on EmpID alone and ProjID alone):
• Employee(EmpID [PK], EmpName, DeptID, DeptName)
• Project(ProjID [PK], ProjTitle)
• Assignment(EmpID [PK, FK], ProjID [PK, FK], HoursWorked)

Step 3 — 3NF (Eliminate Transitive Dependency EmpID → DeptID → DeptName):
• Department(DeptID [PK], DeptName)
• Employee(EmpID [PK], EmpName, DeptID [FK])
• Project(ProjID [PK], ProjTitle)
• Assignment(EmpID [PK, FK], ProjID [PK, FK], HoursWorked)

All 4 resulting tables are now in 3NF (and BCNF), eliminating insertion, update, and deletion anomalies.`,
      },
      {
        id: 'mt_c5',
        number: 'Q13',
        section: 'cse',
        marks: 7,
        title: 'IPv4 CIDR Subnetting & TCP vs. UDP',
        prompt:
          '(a) Subnet the IPv4 block 192.168.100.0/24 into 4 equal subnets. State the new CIDR prefix, subnet mask, usable hosts per subnet, and list Network ID, Usable Range, and Broadcast IP for all 4 subnets. (4.5)\n(b) Write 4 key differences between TCP and UDP. (2.5)',
        rubric: 'Mask /26 (255.255.255.192), 62 hosts, and all 4 accurate ranges (4.5) + 4 clean TCP vs UDP criteria (2.5).',
        modelAnswer: `(a) Subnetting 192.168.100.0/24 into 4 Subnets:
• Borrow 2 bits (2^2 = 4) → New Prefix: /26 | Subnet Mask: 255.255.255.192
• Block size = 2^(32-26) = 64 | Usable hosts/subnet = 64 - 2 = 62
  1. Net: 192.168.100.0   | Usable: .1 – .62     | Broadcast: .63
  2. Net: 192.168.100.64  | Usable: .65 – .126   | Broadcast: .127
  3. Net: 192.168.100.128 | Usable: .129 – .190  | Broadcast: .191
  4. Net: 192.168.100.192 | Usable: .193 – .254  | Broadcast: .255

(b) TCP vs. UDP:
• Connection: TCP is connection-oriented (3-way handshake); UDP is connectionless.
• Reliability: TCP guarantees delivery & ordering (ACKs/retransmission); UDP is best-effort.
• Header Size: TCP minimum 20 bytes; UDP fixed 8 bytes.
• Use Cases: TCP → HTTPS, SSH, SMTP, FTP; UDP → DNS, DHCP, VoIP, Live Streaming.`,
      },
      {
        id: 'mt_c6',
        number: 'Q14',
        section: 'cse',
        marks: 6,
        title: 'Short C/C++ Coding & OOP Design',
        prompt:
          '(a) Write a C/C++ function to check whether a given string is a Palindrome (state Time & Space complexity). (3)\n(b) Differentiate between Compile-time Polymorphism and Runtime Polymorphism with a brief example, and define the Liskov Substitution Principle (LSP). (3)',
        rubric: 'Working O(n) two-pointer palindrome code + complexity (3) + Overloading vs Virtual Overriding + LSP definition (3).',
        modelAnswer: `(a) Palindrome Check in C/C++:
bool isPalindrome(const char s[]) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        l++; r--;
    }
    return true;
}
// Time Complexity: O(n) | Space Complexity: O(1)

(b) Polymorphism & LSP:
• Compile-time (Static) Polymorphism is resolved at compile time via Method/Operator Overloading (e.g., add(int, int) vs add(double, double)).
• Runtime (Dynamic) Polymorphism is resolved at run time via Method Overriding using virtual functions (vtable dispatch through a base-class pointer).
• Liskov Substitution Principle (LSP): Objects of a subclass must be substitutable for objects of their superclass without breaking the correctness of the program.`,
      },
      {
        id: 'mt_c7',
        number: 'Q15',
        section: 'cse',
        marks: 5,
        title: 'Operating Systems: CPU Scheduling & Deadlock',
        prompt:
          '(a) Processes P1(BT=6), P2(BT=2), P3(BT=8), P4(BT=3) all arrive at t=0. Using Non-Preemptive Shortest Job First (SJF), draw the Gantt chart and compute Average Waiting Time and Average Turnaround Time. (3)\n(b) List the 4 necessary (Coffman) conditions for Deadlock and state how Aging solves Starvation. (2)',
        rubric: 'Correct SJF order P2(2)->P4(3)->P1(6)->P3(8), Avg WT=4.5, Avg TAT=9.25 (3) + All 4 Coffman conditions & Aging (2).',
        modelAnswer: `(a) Non-Preemptive SJF Scheduling:
Order: P2 (2) → P4 (3) → P1 (6) → P3 (8)
Gantt Chart: | P2 (0–2) | P4 (2–5) | P1 (5–11) | P3 (11–19) |
• Completion / TAT (since AT = 0): P2 = 2, P4 = 5, P1 = 11, P3 = 19
  → Avg TAT = (2 + 5 + 11 + 19) / 4 = 37 / 4 = 9.25 ms
• Waiting Time (TAT - BT): P2 = 0, P4 = 2, P1 = 5, P3 = 11
  → Avg WT = (0 + 2 + 5 + 11) / 4 = 18 / 4 = 4.50 ms

(b) Four Necessary Deadlock Conditions: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, (4) Circular Wait.
Aging prevents starvation by gradually increasing the priority of processes that wait in the ready queue for a long time.`,
      },
      {
        id: 'mt_c8',
        number: 'Q16',
        section: 'cse',
        marks: 5,
        title: 'Containerization, RAID & Disaster Recovery',
        prompt:
          '(a) Compare Docker Containers vs. Virtual Machines (3 points) and state the role of Kubernetes. (2.5)\n(b) Differentiate between RAID 5 and RAID 6, and between a Hot Site and a Cold Site. (2.5)',
        rubric: 'Kernel sharing/startup/isolation + K8s orchestration (2.5) + Single vs double parity & Hot vs Cold site RTO/RPO (2.5).',
        modelAnswer: `(a) Docker Containers vs. VMs:
• OS Kernel: Containers share the host OS kernel; VMs boot a full separate Guest OS via a hypervisor.
• Footprint & Startup: Containers are MB-sized and start in seconds; VMs are GB-sized and take minutes.
• Isolation: Containers use OS namespaces/cgroups; VMs provide stronger hardware-level isolation.
• Kubernetes (K8s) is a container orchestration platform that automates deployment, scaling, self-healing, and networking of containers across clusters.

(b) RAID & DR Sites:
• RAID 5 uses block-level striping with single distributed parity (tolerates 1 disk failure; min 3 disks). RAID 6 uses dual distributed parity (tolerates 2 simultaneous disk failures; min 4 disks).
• Hot Site is a fully equipped, real-time synced standby facility allowing near-immediate failover (lowest RTO/RPO). Cold Site provides only physical space, power, and cooling—hardware and backups must be installed after a disaster (highest RTO).`,
      },
    ],
  },
  {
    key: 'gk',
    title: 'Section D — General Knowledge & BHTPA / ICT Affairs',
    totalMarks: 30,
    recommendedMinutes: 25,
    instructions: 'Answer all 15 short questions clearly in 1–2 concise lines each (2 marks each = 30 marks).',
    questions: [
      {
        id: 'mt_g1',
        number: 'Q17',
        section: 'gk',
        marks: 2,
        title: 'BHTPA Legal Foundation & Parent Division',
        prompt: 'Under which Act and under which Government Division was the Bangladesh Hi-Tech Park Authority (BHTPA) established?',
        rubric: 'Act & year (1) + ICT Division (1).',
        modelAnswer: 'Established under the Bangladesh Hi-Tech Park Authority Act, 2010, operating under the Information and Communication Technology (ICT) Division (Ministry of Posts, Telecommunications and Information Technology).',
      },
      {
        id: 'mt_g2',
        number: 'Q18',
        section: 'gk',
        marks: 2,
        title: 'Flagship Hi-Tech Parks & National Tier-IV Data Center',
        prompt: 'Where is Bangladesh’s National Tier-IV Data Center located, and which was the first operational Software Technology Park outside Dhaka?',
        rubric: 'Kaliakoir, Gazipur (1) + Jashore STP (1).',
        modelAnswer: 'The National Tier-IV Data Center is located at Kaliakoir Hi-Tech City, Gazipur. The first operational Software Technology Park outside Dhaka is the Jashore Software Technology Park (STP).',
      },
      {
        id: 'mt_g3',
        number: 'Q19',
        section: 'gk',
        marks: 2,
        title: 'BGD e-GOV CIRT',
        prompt: 'What does BGD e-GOV CIRT stand for, and which agency maintains it?',
        rubric: 'Full expansion (1) + BCC (1).',
        modelAnswer: 'Bangladesh Government’s e-Government Computer Incident Response Team (BGD e-GOV CIRT), maintained by the Bangladesh Computer Council (BCC) under the ICT Division.',
      },
      {
        id: 'mt_g4',
        number: 'Q20',
        section: 'gk',
        marks: 2,
        title: 'One-Stop Service (OSS) at BHTPA',
        prompt: 'What is the main purpose of BHTPA’s One-Stop Service (OSS) portal?',
        rubric: 'Single-window investor approvals/licensing (2).',
        modelAnswer: 'BHTPA’s OSS provides a single digital window enabling local and foreign IT investors in Hi-Tech Parks to obtain company clearances, permits, utility connections, and incentives rapidly online.',
      },
      {
        id: 'mt_g5',
        number: 'Q21',
        section: 'gk',
        marks: 2,
        title: 'Bangladesh Digital Payment Switches',
        prompt: 'Write the full forms of RTGS and NPSB in Bangladesh’s banking payment ecosystem.',
        rubric: '1 mark per exact full form.',
        modelAnswer: '• RTGS: Real-Time Gross Settlement\n• NPSB: National Payment Switch Bangladesh',
      },
      {
        id: 'mt_g6',
        number: 'Q22',
        section: 'gk',
        marks: 2,
        title: 'Digital Governance International Collaboration',
        prompt: 'With which European country has Bangladesh collaborated on its "One Citizen, One ID" digital governance initiative, and why is that country renowned in ICT?',
        rubric: 'Estonia (1) + e-Estonia / X-Road digital governance (1).',
        modelAnswer: 'Estonia — globally renowned for its "e-Estonia" digital public infrastructure and X-Road secure data-exchange backbone.',
      },
      {
        id: 'mt_g7',
        number: 'Q23',
        section: 'gk',
        marks: 2,
        title: 'Liberation War of 1971',
        prompt: 'How many sectors was Bangladesh divided into during the 1971 Liberation War, and which sector had no fixed land boundary (naval commando sector)?',
        rubric: '11 sectors (1) + Sector 10 (1).',
        modelAnswer: 'Bangladesh was divided into 11 sectors; Sector 10 was the naval commando sector covering waterways and ports with no fixed territorial land boundary.',
      },
      {
        id: 'mt_g8',
        number: 'Q24',
        section: 'gk',
        marks: 2,
        title: 'Constitution of Bangladesh',
        prompt: 'Which Articles of the Constitution of Bangladesh guarantee (a) Equality before law and (b) Freedom of thought, conscience, and speech?',
        rubric: 'Article 27 (1) + Article 39 (1).',
        modelAnswer: '(a) Article 27 guarantees equality before law and equal protection of law.\n(b) Article 39 guarantees freedom of thought, conscience, and speech.',
      },
      {
        id: 'mt_g9',
        number: 'Q25',
        section: 'gk',
        marks: 2,
        title: 'Government Revenue & Inflation Metric',
        prompt: 'What is the largest single source of tax revenue for the Government of Bangladesh, and which index primarily measures consumer inflation?',
        rubric: 'VAT (1) + CPI (1).',
        modelAnswer: 'Value Added Tax (VAT) is the largest single source of tax revenue; the Consumer Price Index (CPI) is primarily used to measure inflation.',
      },
      {
        id: 'mt_g10',
        number: 'Q26',
        section: 'gk',
        marks: 2,
        title: 'Major Infrastructure Facts',
        prompt: 'State the length of the Padma Multipurpose Bridge and the location of Bangladesh’s first deep-sea port project.',
        rubric: '6.15 km (1) + Matarbari, Maheshkhali, Cox’s Bazar (1).',
        modelAnswer: 'The Padma Multipurpose Bridge is 6.15 km long; Bangladesh’s first deep-sea port is located at Matarbari (Maheshkhali, Cox’s Bazar).',
      },
      {
        id: 'mt_g11',
        number: 'Q27',
        section: 'gk',
        marks: 2,
        title: 'BIMSTEC & Regional Cooperation',
        prompt: 'Where is the permanent Secretariat of BIMSTEC located, and how many member states belong to it?',
        rubric: 'Dhaka, Bangladesh (1) + 7 member states (1).',
        modelAnswer: 'The BIMSTEC Secretariat is located in Dhaka, Bangladesh, with 7 member states (Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka, Thailand).',
      },
      {
        id: 'mt_g12',
        number: 'Q28',
        section: 'gk',
        marks: 2,
        title: 'UN Specialized Agencies & Headquarters',
        prompt: 'Where are the headquarters of (a) ITU (International Telecommunication Union) and (b) ICJ (International Court of Justice)?',
        rubric: 'Geneva, Switzerland (1) + The Hague, Netherlands (1).',
        modelAnswer: '(a) ITU Headquarters: Geneva, Switzerland.\n(b) ICJ Headquarters: The Hague, Netherlands.',
      },
      {
        id: 'mt_g13',
        number: 'Q29',
        section: 'gk',
        marks: 2,
        title: 'Global Tech & Contactless Standards',
        prompt: 'What does NFC stand for in contactless digital payments, and what is the standard acronym for Bangladesh’s national interoperable merchant QR code?',
        rubric: 'Near Field Communication (1) + Bangla QR (1).',
        modelAnswer: '• NFC: Near Field Communication (13.56 MHz short-range wireless).\n• National QR standard: Bangla QR.',
      },
      {
        id: 'mt_g14',
        number: 'Q30',
        section: 'gk',
        marks: 2,
        title: 'Bangladesh Geography & GI Products',
        prompt: 'Which river separates Bangladesh from Myanmar, and which district is famous for the GI-registered "Khirsapat" mango?',
        rubric: 'Naf River (1) + Chapainawabganj (1).',
        modelAnswer: 'The Naf River separates Bangladesh from Myanmar; Khirsapat mango is a GI product of Chapainawabganj district.',
      },
      {
        id: 'mt_g15',
        number: 'Q31',
        section: 'gk',
        marks: 2,
        title: 'Capital Market & Central Bank Regulation',
        prompt: 'Which two institutions regulate (a) the banking sector and (b) the capital/stock market in Bangladesh?',
        rubric: 'Bangladesh Bank (1) + BSEC (1).',
        modelAnswer: '(a) Banking sector regulator: Bangladesh Bank.\n(b) Capital/stock market regulator: Bangladesh Securities and Exchange Commission (BSEC).',
      },
    ],
  },
];
