import { Dataset, Question } from '@/types/dataset';
import { QuizConfig, TimerMode } from '@/types/quiz';

export const BB_AD_SUBJECT_KEY = 'BB-AD-ICT';
export const BB_AD_PRESET_NAME = 'Bangladesh Bank AD (IT) Mock Exam';
export const BB_AD_QUESTION_COUNT = 20;
export const BB_AD_TIME_LIMIT_SECONDS = 20 * 60;

export interface BbAdRotationState {
  /** Unused question keys per topic. The front of each list is served next. */
  remaining: Record<string, string[]>;
  /** Question keys already used in earlier papers, per topic. */
  served: Record<string, string[]>;
}

export function isBbAdDataset(dataset: Dataset): boolean {
  const filePath = dataset.filePath || '';
  return (
    dataset.subject === BB_AD_SUBJECT_KEY ||
    filePath === BB_AD_SUBJECT_KEY ||
    filePath.startsWith(`${BB_AD_SUBJECT_KEY}/`) ||
    filePath.startsWith(`${BB_AD_SUBJECT_KEY}\\`) ||
    dataset.dataset_id.startsWith('bangladesh_bank_ad_ict')
  );
}

export function questionKey(question: { dataset_id?: string; id: string }): string {
  return `${question.dataset_id || ''}::${question.id}`;
}

export interface QuizGenerationResult {
  success: boolean;
  questions: Question[];
  totalAvailable: number;
  requestedCount: number;
  totalTimeLimitSeconds: number;
  warning?: string;
  error?: string;
}

/**
 * Modern Fisher-Yates (Knuth) unbiased shuffle.
 */
export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Calculates total allocated exam time in seconds according to selected TimerMode.
 * - 'dataset_recommended': Sum of question time_seconds (defaults to 60s if not set)
 * - 'standard_exam': Exactly 60s per question (Bangladesh Bank AD IT / BPSC style)
 * - 'speed_drill': Fast pace 45s per question
 * - 'untimed': 0 (no cutoff)
 */
export function calculateTotalTimeLimit(
  questions: Question[],
  mode: TimerMode = 'dataset_recommended'
): number {
  if (mode === 'untimed') return 0;
  if (mode === 'standard_exam') {
    return questions.length * 60;
  }
  if (mode === 'speed_drill') {
    return questions.length * 45;
  }
  // dataset_recommended: sum of each question's time_seconds (fallback 60)
  return questions.reduce((sum, q) => sum + (q.time_seconds && q.time_seconds > 0 ? q.time_seconds : 60), 0);
}

/**
 * Format seconds into a friendly human-readable duration (e.g. "7m 30s" or "10 mins").
 */
export function formatDurationLabel(seconds: number): string {
  if (seconds <= 0) return 'Untimed';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (secs === 0) {
    return `${mins} min${mins === 1 ? '' : 's'}`;
  }
  return `${mins}m ${secs}s`;
}

/**
 * Filter pool of questions based on config (subject, dataset, topics, difficulty).
 */
export function filterQuestions(
  allDatasets: Dataset[],
  config: QuizConfig
): { matchedQuestions: Question[]; topicsMap: Record<string, string> } {
  const topicsMap: Record<string, string> = {};

  // 1. Filter datasets by subject and datasetId
  let relevantDatasets = allDatasets;
  if (config.subject && config.subject !== 'all') {
    relevantDatasets = relevantDatasets.filter((d) => d.subject === config.subject);
  }
  if (config.datasetId && config.datasetId !== 'all') {
    relevantDatasets = relevantDatasets.filter((d) => d.dataset_id === config.datasetId);
  }

  // Populate topicsMap for all relevant datasets
  for (const ds of relevantDatasets) {
    Object.assign(topicsMap, ds.topics);
  }

  // 2. Extract questions and apply topic & difficulty filters
  const pool: Question[] = [];
  const seenIds = new Set<string>();

  for (const ds of relevantDatasets) {
    for (const q of ds.questions) {
      // Ensure question has dataset context
      const questionItem: Question = {
        ...q,
        dataset_id: q.dataset_id || ds.dataset_id,
        dataset_title: q.dataset_title || ds.title,
        subject: q.subject || ds.subject,
      };

      // Topic filter: if config.selectedTopics is non-empty, must match
      if (
        config.selectedTopics &&
        config.selectedTopics.length > 0 &&
        !config.selectedTopics.includes(questionItem.topic)
      ) {
        continue;
      }

      // Difficulty filter: if not 'all', must match
      if (
        config.difficulty &&
        config.difficulty !== 'all' &&
        questionItem.difficulty !== config.difficulty
      ) {
        continue;
      }

      // Prevent duplicates across datasets if same ID exists
      if (!seenIds.has(questionItem.id)) {
        seenIds.add(questionItem.id);
        pool.push(questionItem);
      }
    }
  }

  return { matchedQuestions: pool, topicsMap };
}

/**
 * Generate a quiz from datasets and config.
 */
export function generateQuiz(
  allDatasets: Dataset[],
  config: QuizConfig
): QuizGenerationResult {
  const { matchedQuestions } = filterQuestions(allDatasets, config);

  if (matchedQuestions.length === 0) {
    return {
      success: false,
      questions: [],
      totalAvailable: 0,
      requestedCount: config.questionCount,
      totalTimeLimitSeconds: 0,
      error:
        'No questions match your selected criteria. Try selecting more topics or changing the difficulty filter.',
    };
  }

  // Randomize the order of matching questions
  const shuffled = shuffleArray(matchedQuestions);

  // Take requested count or maximum available
  const countToTake = Math.min(config.questionCount, shuffled.length);
  const selectedQuestions = shuffled.slice(0, countToTake);

  const timerMode = config.timerMode || 'dataset_recommended';
  const totalTimeLimitSeconds = calculateTotalTimeLimit(selectedQuestions, timerMode);

  let warning: string | undefined;
  if (config.questionCount > shuffled.length) {
    warning = `Only ${shuffled.length} questions match your filter. The quiz has been generated with all ${shuffled.length} available questions.`;
  }

  return {
    success: true,
    questions: selectedQuestions,
    totalAvailable: shuffled.length,
    requestedCount: config.questionCount,
    totalTimeLimitSeconds,
    warning,
  };
}

/**
 * Give every topic at least one seat, then hand leftover seats to the
 * largest banks, one at a time, without exceeding a topic's pool.
 */
export function allocateTopicQuotas(
  topicCounts: Record<string, number>,
  total: number
): Record<string, number> {
  const topics = Object.keys(topicCounts).filter((topic) => topicCounts[topic] > 0);
  const quotas: Record<string, number> = {};
  if (topics.length === 0 || total <= 0) return quotas;

  const ordered = [...topics].sort((a, b) => {
    if (topicCounts[b] !== topicCounts[a]) return topicCounts[b] - topicCounts[a];
    return a.localeCompare(b);
  });

  const included = ordered.slice(0, Math.min(total, ordered.length));
  for (const topic of included) quotas[topic] = 1;

  let remaining = total - included.length;
  while (remaining > 0) {
    let progressed = false;
    for (const topic of ordered) {
      if (remaining <= 0) break;
      if (quotas[topic] == null) continue;
      if (quotas[topic] < topicCounts[topic]) {
        quotas[topic] += 1;
        remaining -= 1;
        progressed = true;
      }
    }
    if (!progressed) break;
  }

  return quotas;
}

function cloneRotationState(state?: BbAdRotationState | null): BbAdRotationState {
  const cloneMap = (source?: Record<string, string[]>) => {
    const copy: Record<string, string[]> = {};
    if (!source) return copy;
    for (const [topic, keys] of Object.entries(source)) {
      copy[topic] = [...keys];
    }
    return copy;
  };

  return {
    remaining: cloneMap(state?.remaining),
    served: cloneMap(state?.served),
  };
}

function uniqueValidKeys(keys: string[] | undefined, valid: Set<string>): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const key of keys || []) {
    if (!valid.has(key) || seen.has(key)) continue;
    seen.add(key);
    result.push(key);
  }
  return result;
}

function drawTopicQuestions(
  topic: string,
  questions: Question[],
  quota: number,
  state: BbAdRotationState
): Question[] {
  const byKey = new Map(questions.map((question) => [questionKey(question), question]));
  const valid = new Set(byKey.keys());

  let remaining = uniqueValidKeys(state.remaining[topic], valid);
  let served = uniqueValidKeys(state.served[topic], valid);
  const known = new Set([...remaining, ...served]);
  const unseen = shuffleArray([...valid].filter((key) => !known.has(key)));
  remaining = [...remaining, ...unseen];

  if (remaining.length < quota) {
    const queued = new Set(remaining);
    const recycled = shuffleArray(served.filter((key) => !queued.has(key)));
    remaining = [...remaining, ...recycled];
    served = [];
  }

  const taken = remaining.splice(0, Math.min(quota, remaining.length));
  state.remaining[topic] = remaining;
  state.served[topic] = [...served, ...taken];
  return taken.map((key) => byKey.get(key)!);
}

export interface BbAdQuizGenerationResult extends QuizGenerationResult {
  nextState: BbAdRotationState;
}

/**
 * Build one Bangladesh Bank AD (IT) paper from the BB-AD-ICT bank.
 * Every topic is represented. Question keys already served stay out of
 * later papers until that topic's pool is exhausted, then the topic is reshuffled.
 */
export function generateBbAdMockExam(
  allDatasets: Dataset[],
  priorState?: BbAdRotationState | null,
  questionCount: number = BB_AD_QUESTION_COUNT
): BbAdQuizGenerationResult {
  const nextState = cloneRotationState(priorState);
  const bank = allDatasets.filter(isBbAdDataset);

  const grouped = new Map<string, Question[]>();
  for (const dataset of bank) {
    for (const question of dataset.questions) {
      const item: Question = {
        ...question,
        dataset_id: question.dataset_id || dataset.dataset_id,
        dataset_title: question.dataset_title || dataset.title,
        subject: question.subject || dataset.subject,
      };
      const list = grouped.get(item.topic) || [];
      list.push(item);
      grouped.set(item.topic, list);
    }
  }

  const topicCounts: Record<string, number> = {};
  for (const [topic, questions] of grouped) {
    const seen = new Set<string>();
    const unique = questions.filter((question) => {
      const key = questionKey(question);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    grouped.set(topic, unique);
    topicCounts[topic] = unique.length;
  }

  const totalAvailable = Object.values(topicCounts).reduce((sum, count) => sum + count, 0);
  if (totalAvailable === 0) {
    return {
      success: false,
      questions: [],
      totalAvailable: 0,
      requestedCount: questionCount,
      totalTimeLimitSeconds: 0,
      nextState,
      error: 'No Bangladesh Bank AD (IT) questions were found in data/BB-AD-ICT.',
    };
  }

  const quotas = allocateTopicQuotas(topicCounts, questionCount);
  const selected: Question[] = [];
  const topics = Object.keys(quotas).sort();
  for (const topic of topics) {
    selected.push(...drawTopicQuestions(topic, grouped.get(topic) || [], quotas[topic], nextState));
  }

  const questions = shuffleArray(selected);
  let warning: string | undefined;
  if (questions.length < questionCount) {
    warning = `Only ${questions.length} Bangladesh Bank AD (IT) questions are available. This paper uses all of them.`;
  }

  return {
    success: questions.length > 0,
    questions,
    totalAvailable,
    requestedCount: questionCount,
    totalTimeLimitSeconds: questions.length > 0 ? BB_AD_TIME_LIMIT_SECONDS : 0,
    warning,
    error: questions.length > 0 ? undefined : 'Failed to build a Bangladesh Bank AD (IT) paper.',
    nextState,
  };
}
