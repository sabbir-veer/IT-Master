export interface StatFormula {
  name: string;
  formula: string;
  whenToUse: string;
}

export interface WorkedProblem {
  id: string;
  number: number;
  topic: string;
  prompt: string;
  solution: string;
  finalAnswer: string;
}

export interface FocusEssayItem {
  id: string;
  number: number;
  title: string;
  wordCount: string;
  essay: string;
}

export interface TranslationItem {
  id: string;
  number: number;
  topic: string;
  bangla: string;
  english: string;
}

export const STATS_FORMULAS: StatFormula[] = [
  { name: 'Arithmetic Mean (Ungrouped / Grouped)', formula: 'x̄ = (Σx) / n   |   x̄ = (Σ f·x) / N', whenToUse: 'Average of raw data or frequency table (x = class midpoint)' },
  { name: 'Median (Grouped)', formula: 'Median = L + [((N/2) - CF) / f] × h', whenToUse: 'Middle value of skewed income/transaction distributions' },
  { name: 'Variance & Standard Deviation', formula: 'σ² = (Σx² / n) - x̄²   |   s² = Σ(x - x̄)² / (n - 1)   |   SD = √Variance', whenToUse: 'Measures spread around the mean (use n-1 for sample, n for population)' },
  { name: 'Coefficient of Variation (CV)', formula: 'CV = (SD / Mean) × 100%', whenToUse: 'Compare relative consistency between two datasets (lower CV = more consistent)' },
  { name: 'Conditional Probability & Bayes’ Theorem', formula: 'P(A|B) = [P(B|A)·P(A)] / P(B)', whenToUse: 'Fraud alert / medical test posterior probability problems' },
  { name: 'Binomial Distribution', formula: 'P(X = k) = C(n, k) · p^k · (1 - p)^(n - k)   |   Mean = np, Var = npq', whenToUse: 'Fixed n independent Bernoulli trials (e.g., defective chips / coin flips)' },
  { name: 'Poisson Distribution', formula: 'P(X = k) = (e^(-λ) · λ^k) / k!   |   Mean = Var = λ', whenToUse: 'Rare event count per interval (e.g., server crashes or ATM failures/hour)' },
  { name: 'Normal Z-Score & Empirical Rule', formula: 'Z = (X - μ) / σ   |   68% (±1σ), 95% (±2σ), 99.7% (±3σ)', whenToUse: 'Standardizing normal random variables for probability lookup' },
  { name: 'Karl Pearson Correlation (r)', formula: 'r = [nΣxy - (Σx)(Σy)] / √([nΣx² - (Σx)²][nΣy² - (Σy)²])', whenToUse: 'Linear strength & direction (-1 ≤ r ≤ +1) between two variables' },
  { name: 'Simple Linear Regression (y on x)', formula: 'y = a + bx,   b = [nΣxy - ΣxΣy] / [nΣx² - (Σx)²],   a = ȳ - b·x̄', whenToUse: 'Predict dependent variable y from independent variable x' },
  { name: 'Hypothesis Testing (Z / t-test)', formula: 'Z = (x̄ - μ₀) / (σ / √n)   |   Reject H₀ if |Z| > Z_α (1.96 at α=0.05 two-tailed)', whenToUse: 'Testing a claim about population mean; p-value < α ⇒ Reject H₀' },
  { name: 'Chi-Square (χ²) Goodness-of-Fit', formula: 'χ² = Σ [(O - E)² / E],   df = k - 1', whenToUse: 'Testing whether observed frequencies match expected distribution' },
];

export const STATS_PROBLEMS: WorkedProblem[] = [
  {
    id: 'st1',
    number: 1,
    topic: 'Mean, Variance, SD & CV',
    prompt: 'The daily server response latencies (in ms) over 5 days are: 10, 12, 14, 16, 18. Calculate the Mean, Population Variance, Population Standard Deviation, and Coefficient of Variation.',
    solution: `1. Mean (x̄) = (10 + 12 + 14 + 16 + 18) / 5 = 70 / 5 = 14 ms.
2. Deviations (x - x̄): -4, -2, 0, +2, +4.
3. Squared deviations: 16 + 4 + 0 + 4 + 16 = 40.
4. Population Variance (σ²) = 40 / 5 = 8 ms². (Note: Sample variance s² = 40 / 4 = 10.)
5. Population SD (σ) = √8 ≈ 2.83 ms.
6. Coefficient of Variation (CV) = (2.83 / 14) × 100% ≈ 20.20%.`,
    finalAnswer: 'Mean = 14 ms, σ² = 8, σ ≈ 2.83 ms, CV ≈ 20.20%',
  },
  {
    id: 'st2',
    number: 2,
    topic: 'Grouped Mean & Median',
    prompt: 'Transaction counts by latency class: [0–10): 4, [10–20): 6, [20–30): 10, [30–40): 5. Find the Grouped Mean and Median.',
    solution: `Total N = 4 + 6 + 10 + 5 = 25. Midpoints (x): 5, 15, 25, 35.
1. Grouped Mean:
   Σ(f·x) = (4×5) + (6×15) + (10×25) + (5×35) = 20 + 90 + 250 + 175 = 535.
   x̄ = 535 / 25 = 21.4.
2. Grouped Median:
   N/2 = 12.5. Cumulative frequencies: 4, 10, 20, 25 → Median class is [20–30).
   L = 20, CF = 10, f = 10, h = 10.
   Median = 20 + ((12.5 - 10) / 10) × 10 = 20 + 2.5 = 22.5.`,
    finalAnswer: 'Grouped Mean = 21.4 | Grouped Median = 22.5',
  },
  {
    id: 'st3',
    number: 3,
    topic: 'Bayes’ Theorem (Banking Fraud Detection)',
    prompt: 'In an online bank, 1% of transactions are fraudulent. A fraud model flags 95% of true frauds (True Positive) and mistakenly flags 5% of legitimate transactions (False Positive). If a transaction is flagged, what is the probability it is actually fraudulent?',
    solution: `Let F = Fraud, A = Flagged Alert.
Given: P(F) = 0.01, P(F') = 0.99, P(A|F) = 0.95, P(A|F') = 0.05.
1. Total probability of alert:
   P(A) = P(A|F)P(F) + P(A|F')P(F') = (0.95)(0.01) + (0.05)(0.99) = 0.0095 + 0.0495 = 0.0590.
2. By Bayes’ Theorem:
   P(F|A) = 0.0095 / 0.0590 = 95 / 590 ≈ 0.1610 = 16.1%.`,
    finalAnswer: 'P(Fraud | Flagged) ≈ 16.1% (95/590)',
  },
  {
    id: 'st4',
    number: 4,
    topic: 'Karl Pearson Correlation Coefficient (r)',
    prompt: 'Compute Karl Pearson’s correlation coefficient r for X = {1, 2, 3, 4, 5} and Y = {2, 4, 5, 4, 5}.',
    solution: `n = 5. Σx = 15, Σy = 20, Σx² = 55, Σy² = 86, Σxy = (2 + 8 + 15 + 16 + 25) = 66.
Numerator = nΣxy - (Σx)(Σy) = 5(66) - 15(20) = 330 - 300 = 30.
Denom_X = nΣx² - (Σx)² = 5(55) - 225 = 50.
Denom_Y = nΣy² - (Σy)² = 5(86) - 400 = 30.
r = 30 / √(50 × 30) = 30 / √1500 = 30 / 38.73 ≈ +0.7746 (strong positive linear correlation).`,
    finalAnswer: 'r ≈ +0.775',
  },
  {
    id: 'st5',
    number: 5,
    topic: 'Simple Linear Regression (y on x)',
    prompt: 'Using X = {1, 2, 3, 4, 5} and Y = {2, 4, 5, 4, 5} above, find the regression line y = a + bx and predict y when x = 6.',
    solution: `From above: x̄ = 3, ȳ = 4, nΣxy - ΣxΣy = 30, nΣx² - (Σx)² = 50.
1. Slope b = 30 / 50 = 0.6.
2. Intercept a = ȳ - b·x̄ = 4 - (0.6)(3) = 4 - 1.8 = 2.2.
3. Regression line: y = 2.2 + 0.6x.
4. For x = 6: y = 2.2 + 0.6(6) = 2.2 + 3.6 = 5.8.`,
    finalAnswer: 'y = 2.2 + 0.6x  →  ŷ(6) = 5.8',
  },
  {
    id: 'st6',
    number: 6,
    topic: 'Binomial Distribution',
    prompt: 'Each transmitted network packet has a 10% chance of corruption independently. Out of 4 packets, find the probability that (a) none are corrupted and (b) at least 1 is corrupted.',
    solution: `n = 4, p = 0.1, q = 0.9.
(a) P(X = 0) = C(4, 0) × (0.1)^0 × (0.9)^4 = 1 × 1 × 0.6561 = 0.6561 (65.61%).
(b) P(X >= 1) = 1 - P(X = 0) = 1 - 0.6561 = 0.3439 (34.39%).`,
    finalAnswer: '(a) 0.6561  |  (b) 0.3439',
  },
  {
    id: 'st7',
    number: 7,
    topic: 'Poisson Distribution',
    prompt: 'An ATM switch experiences an average of λ = 2 minor timeouts per hour. Find the probability of observing exactly 3 timeouts in a given hour (use e^(-2) ≈ 0.1353).',
    solution: `P(X = k) = (e^(-λ) · λ^k) / k!
For λ = 2, k = 3:
P(X = 3) = (0.1353 × 2^3) / 3! = (0.1353 × 8) / 6 = 1.0824 / 6 ≈ 0.1804 (18.04%).`,
    finalAnswer: 'P(X = 3) ≈ 0.1804 (18.04%)',
  },
  {
    id: 'st8',
    number: 8,
    topic: 'Normal Distribution & Z-Score',
    prompt: 'API response times follow a Normal distribution with μ = 200 ms and σ = 25 ms. Find the Z-score of a 250 ms response and estimate what percentage of responses fall between 150 ms and 250 ms.',
    solution: `1. Z = (X - μ) / σ = (250 - 200) / 25 = +2.0.
2. Notice 150 ms = μ - 2σ (Z = -2) and 250 ms = μ + 2σ (Z = +2).
3. By the Empirical Rule (68–95–99.7), approximately 95% (exact 95.44%) of responses lie within μ ± 2σ.`,
    finalAnswer: 'Z = +2.0  |  ~95% lie between 150 ms and 250 ms',
  },
  {
    id: 'st9',
    number: 9,
    topic: 'One-Sample Z-Test & Type I / Type II Errors',
    prompt: 'A bank claims mean ATM withdrawal time is μ = 40 s (σ = 6 s). A sample of n = 36 transactions gives x̄ = 42.5 s. Test at α = 0.05 (critical |Z| = 1.96). Also define Type I & Type II Error.',
    solution: `1. Hypotheses: H₀: μ = 40 vs. H₁: μ ≠ 40 (two-tailed, α = 0.05).
2. Test Statistic: Z = (x̄ - μ₀) / (σ / √n) = (42.5 - 40) / (6 / √36) = 2.5 / 1 = +2.50.
3. Decision: Since |Z| = 2.50 > 1.96, REJECT H₀ — mean time differs significantly from 40 s.
4. Errors: Type I Error (α) = rejecting a TRUE H₀ (False Positive); Type II Error (β) = failing to reject a FALSE H₀ (False Negative).`,
    finalAnswer: 'Z = 2.50 > 1.96 → Reject H₀',
  },
  {
    id: 'st10',
    number: 10,
    topic: 'Chi-Square (χ²) Goodness-of-Fit',
    prompt: 'A fair die is rolled 60 times giving observed counts: {8, 12, 9, 11, 13, 7}. Compute the χ² statistic (critical χ² at df=5, α=0.05 is 11.07). Is the die fair?',
    solution: `Expected count per face E = 60 / 6 = 10.
χ² = Σ(O - E)² / E = [(8-10)² + (12-10)² + (9-10)² + (11-10)² + (13-10)² + (7-10)²] / 10
   = (4 + 4 + 1 + 1 + 9 + 9) / 10 = 28 / 10 = 2.80.
Since χ² = 2.80 < 11.07, FAIL TO REJECT H₀ — the die is consistent with being fair.`,
    finalAnswer: 'χ² = 2.80 < 11.07 → Fail to Reject H₀ (Fair die)',
  },
];

export const GENERAL_MATH_PROBLEMS: WorkedProblem[] = [
  {
    id: 'gm1',
    number: 1,
    topic: 'Set Theory (Combined Officer IT Oct 2024 Q2)',
    prompt: 'Find sets X and Y if X ∪ Y = {1, 2, 3, 5, 6, 8, 9, 10}, X ∩ Y = {1, 5}, and Y - X = {2, 6, 9, 10}.',
    solution: `1. Elements in both X and Y: X ∩ Y = {1, 5}.
2. Elements ONLY in Y: Y - X = {2, 6, 9, 10} → so Y = (X ∩ Y) ∪ (Y - X) = {1, 2, 5, 6, 9, 10}.
3. Elements ONLY in X = (X ∪ Y) - Y = {3, 8}.
4. Therefore X = (X ∩ Y) ∪ {3, 8} = {1, 3, 5, 8}.`,
    finalAnswer: 'X = {1, 3, 5, 8}  |  Y = {1, 2, 5, 6, 9, 10}',
  },
  {
    id: 'gm2',
    number: 2,
    topic: 'Probability (Combined Officer IT Oct 2024 Q5)',
    prompt: 'Two unbiased six-sided dice are thrown together. What is the probability that the sum of the two upward faces is 7?',
    solution: `1. Total equally likely outcomes = 6 × 6 = 36.
2. Favorable pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 outcomes.
3. Probability = 6 / 36 = 1/6.`,
    finalAnswer: '1/6',
  },
  {
    id: 'gm3',
    number: 3,
    topic: 'Compound vs. Simple Interest (2-Year Difference)',
    prompt: 'The compound interest (compounded annually) on a sum for 2 years at 8% per annum exceeds the simple interest by Tk. 192. Find the principal.',
    solution: `For 2 years, CI - SI = P × (r / 100)².
192 = P × (8 / 100)² = P × (64 / 10,000)
P = (192 × 10,000) / 64 = 3 × 10,000 = Tk. 30,000.`,
    finalAnswer: 'Tk. 30,000',
  },
  {
    id: 'gm4',
    number: 4,
    topic: 'Marked Price & Discount Profit %',
    prompt: 'A shopkeeper marks an article 40% above cost price and allows a 15% discount on the marked price. Find the net profit percentage.',
    solution: `Let Cost Price (CP) = 100.
Marked Price (MP) = 100 + 40 = 140.
Selling Price (SP) = 140 × (1 - 0.15) = 140 × 0.85 = 119.
Net Profit % = (119 - 100) / 100 × 100% = 19%.`,
    finalAnswer: '19%',
  },
  {
    id: 'gm5',
    number: 5,
    topic: 'Successive Percentage Change (Dec 11 BB AD Preli)',
    prompt: 'A town’s population increases by 10%, then decreases by 10%, and then increases by 20% to reach 59,400. Find the initial population.',
    solution: `Let initial population = P.
P × 1.10 × 0.90 × 1.20 = 59,400
1.188 × P = 59,400 → P = 59,400 / 1.188 = 50,000.`,
    finalAnswer: '50,000',
  },
  {
    id: 'gm6',
    number: 6,
    topic: 'Pipes & Cisterns',
    prompt: 'Pipe A can fill a tank in 4 hours and Pipe B can fill it in 6 hours. How long will both pipes take to fill the tank together?',
    solution: `Rate of A = 1/4 tank/hr; Rate of B = 1/6 tank/hr.
Combined rate = 1/4 + 1/6 = (3 + 2)/12 = 5/12 tank/hr.
Total time = 12/5 = 2.4 hours (2 hours 24 minutes).`,
    finalAnswer: '2.4 hours (2h 24m)',
  },
  {
    id: 'gm7',
    number: 7,
    topic: 'Time & Work (Men & Boys)',
    prompt: 'A job can be finished in 40 days by either 3 men or 5 boys. How many days will 6 men and 10 boys take together?',
    solution: `3 men = 5 boys → 6 men = 10 boys.
Total workforce = 6 men + 10 boys = 10 boys + 10 boys = 20 boys.
Days required = (5 boys × 40 days) / 20 boys = 10 days.`,
    finalAnswer: '10 days',
  },
  {
    id: 'gm8',
    number: 8,
    topic: 'Boats & Streams',
    prompt: 'A boat covers 72 km downstream in 4 hours and 48 km upstream in 6 hours. Find the boat’s speed in still water and the stream’s speed.',
    solution: `Downstream speed D = 72 / 4 = 18 km/h.
Upstream speed U = 48 / 6 = 8 km/h.
Boat speed in still water = (D + U) / 2 = (18 + 8) / 2 = 13 km/h.
Stream speed = (D - U) / 2 = (18 - 8) / 2 = 5 km/h.`,
    finalAnswer: 'Still water: 13 km/h  |  Stream: 5 km/h',
  },
  {
    id: 'gm9',
    number: 9,
    topic: 'Ratio & Mixture',
    prompt: 'The ratio of milk to water in a mixture is 7:4. After adding 18 liters of water, the ratio becomes 7:10. Find the original quantity of milk.',
    solution: `Let milk = 7x, water = 4x.
After adding 18 L water: 7x / (4x + 18) = 7 / 10
Cross-multiply: 70x = 28x + 126 → 42x = 126 → x = 3.
Original milk = 7 × 3 = 21 liters.`,
    finalAnswer: '21 liters',
  },
  {
    id: 'gm10',
    number: 10,
    topic: 'Age Ratio Problem',
    prompt: 'A father is 3 times as old as his son. After 12 years, he will be twice as old as his son. Find their present ages.',
    solution: `Let son = x, father = 3x.
After 12 years: 3x + 12 = 2(x + 12) → 3x + 12 = 2x + 24 → x = 12.
Son = 12 years, Father = 36 years.`,
    finalAnswer: 'Son = 12 years, Father = 36 years',
  },
  {
    id: 'gm11',
    number: 11,
    topic: '2-Set Venn Diagram',
    prompt: 'Out of 50 students, 32 passed Bangla, 28 passed English, and 6 failed both. How many passed both subjects?',
    solution: `Passed at least one = 50 - 6 = 44.
n(B ∩ E) = n(B) + n(E) - n(B ∪ E) = 32 + 28 - 44 = 16 students.`,
    finalAnswer: '16 students',
  },
  {
    id: 'gm12',
    number: 12,
    topic: 'Algebraic Identity (Dec 11 BB AD Preli)',
    prompt: 'If x + 1/x = 3, find the value of x^5 + 1/x^5.',
    solution: `1. x² + 1/x² = (x + 1/x)² - 2 = 9 - 2 = 7.
2. x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 27 - 9 = 18.
3. (x² + 1/x²)(x³ + 1/x³) = x⁵ + 1/x⁵ + (x + 1/x)
   → 7 × 18 = (x⁵ + 1/x⁵) + 3 → x⁵ + 1/x⁵ = 126 - 3 = 123.`,
    finalAnswer: '123',
  },
  {
    id: 'gm13',
    number: 13,
    topic: 'Quadratic Discriminant',
    prompt: 'For which value of k does the quadratic equation x² - 6x + k = 0 have two equal real roots?',
    solution: `For equal roots, Discriminant D = b² - 4ac = 0.
(-6)² - 4(1)(k) = 0 → 36 - 4k = 0 → k = 9.`,
    finalAnswer: 'k = 9',
  },
  {
    id: 'gm14',
    number: 14,
    topic: 'Number Theory (LCM + Remainder)',
    prompt: 'Find the least positive integer that leaves a remainder of 4 when divided by 5, 6, or 8, and is also an exact multiple of 11.',
    solution: `LCM(5, 6, 8) = 120. Number has form N = 120k + 4.
Test multiples of 11:
k=1 → 124 (no); k=2 → 244 (no); k=3 → 364 (no); k=4 → 484 = 11 × 44 (YES!).`,
    finalAnswer: '484',
  },
  {
    id: 'gm15',
    number: 15,
    topic: 'Clock Angle & Train Speed',
    prompt: '(a) Find the smaller angle between the hour and minute hands at 8:25. (b) A 150 m train crosses a 250 m bridge at 72 km/h; find the time taken.',
    solution: `(a) Angle = |30H - 5.5M| = |30(8) - 5.5(25)| = |240 - 137.5| = 102.5°.
(b) Total distance = 150 + 250 = 400 m. Speed = 72 × (5/18) = 20 m/s. Time = 400 / 20 = 20 seconds.`,
    finalAnswer: '(a) 102.5°  |  (b) 20 seconds',
  },
];

export const FOCUS_ESSAYS: FocusEssayItem[] = [
  {
    id: 'fe1',
    number: 1,
    title: 'Central Bank Digital Currency (CBDC): Prospects & Risks for Bangladesh',
    wordCount: '~175 words (8-min exact target)',
    essay: `Central Bank Digital Currency (CBDC)—a sovereign digital form of legal tender—is reshaping modern monetary infrastructure worldwide. For Bangladesh, introducing a well-designed "Digital Taka" could dramatically lower cash printing and distribution costs, accelerate 24×7 retail and interbank settlement, and deepen financial inclusion alongside MFS and Bangla QR.

Crucially, adopting a two-tier intermediated model allows Bangladesh Bank to issue CBDC while commercial banks and PSPs handle KYC, wallets, and customer service—preserving credit intermediation. Programmable CBDC can also ensure leak-proof government-to-person (G2P) social safety-net disbursements and cheaper cross-border remittance settlement.

However, premature deployment carries serious risks: commercial bank deposit flight during financial stress, heightened cyberattack exposure against a central ledger, and the delicate balance between citizen privacy and AML/CFT compliance. Consequently, Bangladesh Bank should pursue a phased, regulatory-sandbox approach—starting with wholesale settlement and offline-capable retail pilots backed by ISO 27001 cybersecurity controls—before nationwide rollout.`,
  },
  {
    id: 'fe2',
    number: 2,
    title: 'Building a Cashless Economy in Bangladesh: Progress & Challenges',
    wordCount: '~170 words',
    essay: `Transitioning toward a cashless economy is essential for enhancing fiscal transparency, curbing informal transactions, and reducing cash-handling expenses in Bangladesh. Over the past decade, Bangladesh Bank has laid a strong digital payment backbone through BD-RTGS, BEFTN, NPSB, BACPS, Binimoy (IDTP), and the national interoperable Bangla QR standard, supported by massive Mobile Financial Services (MFS) adoption.

Digital payments empower micro-merchants to build verifiable transaction histories, unlocking formal credit and widening the tax net without burdening low-income citizens. Yet full cashless adoption faces four obstacles: merchant reluctance due to MDR/transaction fees, fragmented interoperability friction, uneven rural broadband reliability, and low digital-literacy confidence amid rising phishing scams.

To accelerate adoption sustainably, policymakers must incentivize merchant QR acceptance through low-cost settlement tiers, mandate seamless interoperability across banks and MFS, strengthen real-time fraud monitoring, and expand nationwide digital financial literacy. A secure, affordable payment ecosystem will anchor Bangladesh’s inclusive digital growth.`,
  },
  {
    id: 'fe3',
    number: 3,
    title: 'Cybersecurity Resilience in Bangladesh’s Banking Sector',
    wordCount: '~170 words',
    essay: `As Bangladesh’s banking sector embraces real-time payments, open APIs, and mobile banking, cybersecurity has become inseparable from financial stability. Lessons from global SWIFT compromises, ransomware waves, and ATM cash-out attacks underscore that a single technical gap can trigger severe systemic and reputational damage.

Banks today confront sophisticated threats—including SQL injection, phishing-led Corporate Account Takeover (CATO), DDoS disruption, and insider data theft. Addressing these risks demands moving beyond perimeter firewalls toward a Zero Trust Architecture, strict multi-factor authentication (MFA), secure software development (DevSecOps), Hardware Security Modules (HSMs), and 24×7 Security Operations Centers (SOC) integrated with BGD e-GOV CIRT.

Equally vital are synchronous multi-site data center replication for zero-bit data loss, immutable offline backups, periodic penetration testing, and rigorous enforcement of Bangladesh Bank’s ICT Security Guidelines and ISO/IEC 27001. Proactive cyber resilience is the true bedrock of depositor confidence.`,
  },
  {
    id: 'fe4',
    number: 4,
    title: 'Artificial Intelligence & Big Data Analytics in Modern Banking',
    wordCount: '~165 words',
    essay: `Artificial Intelligence (AI) and Big Data analytics are transforming banking from reactive record-keeping into proactive, data-driven intelligence. By analyzing high-velocity transaction streams through platforms like Apache Spark and Kafka, banks can detect anomalous fraud patterns in milliseconds, automate credit risk scoring for SMEs lacking traditional collateral, and personalize customer financial services.

For central banks, AI-powered Supervisory Technology (SupTech) enables early detection of liquidity stress, non-performing loan (NPL) clusters, and money-laundering networks across the banking system. Meanwhile, generative AI assistants streamline internal regulatory research and customer support.

Yet unchecked adoption brings algorithmic bias, model hallucinations, and customer data privacy concerns. Financial institutions must therefore enforce strict data governance, explainable AI (XAI) standards for credit decisions, Retrieval-Augmented Generation (RAG) grounding, and human-in-the-loop oversight. Responsible AI and Big Data governance will define competitive banking in the decade ahead.`,
  },
  {
    id: 'fe5',
    number: 5,
    title: 'Cloud Adoption and Data Sovereignty in Financial Institutions',
    wordCount: '~165 words',
    essay: `Cloud computing and containerization (Docker and Kubernetes) allow financial institutions to scale digital banking workloads elastically while reducing capital expenditure on idle data-center hardware. Hybrid cloud models enable banks to keep core ledgers on-premise while deploying customer-facing apps and analytical sandboxes on cloud infrastructure.

However, central banking regulations rightly prioritize data sovereignty, vendor lock-in mitigation, and strict adherence to the Shared Responsibility Model. Sensitive citizen financial data must remain protected via customer-managed encryption keys (BYOK/HSM), in-country data residency where mandated, and strong contractual audit rights for regulators.

By combining sovereign Tier-IV national data centers with well-governed hybrid cloud architectures, multi-region disaster recovery, and automated security posture management, Bangladesh’s banking industry can harness cloud agility without compromising national financial sovereignty.`,
  },
  {
    id: 'fe6',
    number: 6,
    title: 'Controlling Inflation and Strengthening Macroeconomic Resilience in Bangladesh',
    wordCount: '~165 words',
    essay: `Persistent consumer inflation and foreign-exchange reserve pressures represent key macroeconomic challenges for Bangladesh. Elevated food and energy costs erode real household incomes, while external balance stability remains vital for sustaining industrial raw-material imports and investment confidence.

Restoring macroeconomic resilience demands coordinated monetary and fiscal discipline. On the monetary front, maintaining market-responsive interest and exchange rates helps anchor inflation expectations and encourages formal-channel remittance inflows over informal hundi networks. On the structural side, dismantling domestic supply-chain bottlenecks, expanding cold-storage agricultural logistics, curbing banking-sector non-performing loans (NPLs), and digitizing tax administration to boost the tax-to-GDP ratio are imperative.

Simultaneously diversifying exports beyond RMG into IT/ITES, pharmaceuticals, and light engineering will provide durable foreign-currency buffers, ensuring inclusive and inflation-resilient economic growth.`,
  },
];

export const TRANSLATION_DRILLS: TranslationItem[] = [
  {
    id: 'tr1',
    number: 1,
    topic: 'Central Banking & Payment Systems',
    bangla: 'বাংলাদেশ ব্যাংক দেশের আর্থিক স্থিতিশীলতা বজায় রাখা এবং আধুনিক ডিজিটাল পেমেন্ট ব্যবস্থা পরিচালনায় মুখ্য ভূমিকা পালন করে। আরটিজিএস ও এনপিএসবি-র মতো প্ল্যাটফর্মগুলো আন্তঃব্যাংক লেনদেনকে দ্রুত ও নিরাপদ করেছে।',
    english: 'Bangladesh Bank plays a pivotal role in maintaining financial stability and operating modern digital payment systems. Platforms such as RTGS and NPSB have made interbank transactions faster and more secure.',
  },
  {
    id: 'tr2',
    number: 2,
    topic: 'Cybersecurity in Banking',
    bangla: 'ডিজিটাল ব্যাংকিংয়ের প্রসারের সাথে সাথে সাইবার হামলার ঝুঁকিও বহুগুণ বৃদ্ধি পেয়েছে। গ্রাহকদের আমানত ও তথ্য সুরক্ষায় প্রতিটি ব্যাংককে শক্তিশালী সাইবার নিরাপত্তা কাঠামো ও নিয়মিত অডিট নিশ্চিত করতে হবে।',
    english: 'Alongside the expansion of digital banking, the risk of cyberattacks has multiplied significantly. To safeguard customer deposits and data, every bank must ensure a robust cybersecurity framework and regular audits.',
  },
  {
    id: 'tr3',
    number: 3,
    topic: 'CBDC & Cashless Economy',
    bangla: 'ক্যাশলেস অর্থনীতি গড়ে তুলতে পারলে নগদ অর্থ ছাপানোর ব্যয় কমবে এবং আর্থিক লেনদেনে স্বচ্ছতা বাড়বে। তবে প্রান্তিক জনগোষ্ঠীকে এই ব্যবস্থায় যুক্ত করতে হলে ডিজিটাল সাক্ষরতা বাড়ানো অপরিহার্য।',
    english: 'Building a cashless economy will reduce currency-printing costs and enhance transparency in financial transactions. However, expanding digital literacy is essential to include marginalized populations in this ecosystem.',
  },
  {
    id: 'tr4',
    number: 4,
    topic: 'Fintech & Financial Inclusion',
    bangla: 'ফিনটেক ও মোবাইল আর্থিক সেবার মাধ্যমে গ্রামীণ জনগোষ্ঠী এখন সহজেই ব্যাংকিং সেবার আওতায় আসছে। এতে ক্ষুদ্র উদ্যোক্তাদের জন্য প্রাতিষ্ঠানিক ঋণ পাওয়া আগের চেয়ে অনেক সহজ হয়েছে।',
    english: 'Through fintech and mobile financial services, rural populations are now easily coming under the umbrella of banking services. As a result, obtaining formal credit has become far easier for small entrepreneurs than before.',
  },
  {
    id: 'tr5',
    number: 5,
    topic: 'AI & Big Data',
    bangla: 'কৃত্রিম বুদ্ধিমত্তা ও বিগ ডেটা বিশ্লেষণ ব্যবহার করে ব্যাংকগুলো রিয়েল-টাইমে জালিয়াতি শনাক্ত করতে পারছে। তবে অ্যালগরিদমিক পক্ষপাত ও তথ্য-গোপনীয়তা লঙ্ঘন রোধে কঠোর নীতিমালা প্রয়োজন।',
    english: 'By leveraging artificial intelligence and big data analytics, banks can detect fraud in real time. Nevertheless, strict policies are required to prevent algorithmic bias and data privacy breaches.',
  },
  {
    id: 'tr6',
    number: 6,
    topic: 'Data Center & Disaster Recovery',
    bangla: 'নিরবচ্ছিন্ন ব্যাংকিং সেবা নিশ্চিত করতে আধুনিক ডেটা সেন্টার এবং কার্যকর দুর্যোগ পুনরুদ্ধার পরিকল্পনা (DRP) থাকা বাধ্যতামূলক। যেকোনো কারিগরি বিপর্যয়ে দ্রুত বিকল্প সিস্টেমে স্থানান্তর গ্রাহক আস্থা অটুট রাখে।',
    english: 'Maintaining modern data centers and an effective disaster recovery plan (DRP) is mandatory to ensure uninterrupted banking services. Rapid failover to standby systems during any technical disruption preserves customer trust.',
  },
  {
    id: 'tr7',
    number: 7,
    topic: 'Remittance & Macroeconomic Stability',
    bangla: 'বৈধ ব্যাংকিং চ্যানেলে প্রবাসী আয় বৃদ্ধি বৈদেশিক মুদ্রার রিজার্ভ শক্তিশালী করতে গুরুত্বপূর্ণ অবদান রাখে। এজন্য রেমিট্যান্স পাঠানোর খরচ কমানো এবং তাৎক্ষণিক নিষ্পত্তি নিশ্চিত করা জরুরি।',
    english: 'Increasing expatriate remittances through formal banking channels contributes significantly to strengthening foreign-exchange reserves. Therefore, lowering transfer fees and ensuring instant settlement are imperative.',
  },
  {
    id: 'tr8',
    number: 8,
    topic: 'Good Governance & Automation',
    bangla: 'সরকারি ও আর্থিক প্রতিষ্ঠানে স্বয়ংক্রিয় সফটওয়্যার ব্যবস্থা চালু করলে দুর্নীতির সুযোগ কমে এবং সেবার মান উন্নত হয়। দক্ষ আইসিটি কর্মকর্তারা এই রূপান্তরের মূল চালিকাশক্তি।',
    english: 'Introducing automated software systems in public and financial institutions reduces opportunities for corruption and improves service quality. Skilled ICT officers are the primary driving force behind this transformation.',
  },
];
