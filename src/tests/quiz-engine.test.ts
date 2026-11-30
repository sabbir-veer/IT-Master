import { describe, it, expect } from 'vitest';
import {
  generateQuiz,
  generateBbAdMockExam,
  allocateTopicQuotas,
  questionKey,
  shuffleArray,
  filterQuestions,
  calculateTotalTimeLimit,
  formatDurationLabel,
  BB_AD_QUESTION_COUNT,
  BB_AD_TIME_LIMIT_SECONDS,
} from '@/lib/quiz-engine';
import { scanDatasets } from '@/lib/dataset-scanner';
import { Dataset, Question } from '@/types/dataset';

const mockQuestions: Question[] = [
  {
    id: 'Q1',
    topic: 'keys',
    question: 'Question 1',
    options: ['A', 'B', 'C', 'D'],
    answer: 0,
    difficulty: 'easy',
    time_seconds: 30,
  },
  {
    id: 'Q2',
    topic: 'keys',
    question: 'Question 2',
    options: ['A', 'B', 'C', 'D'],
    answer: 1,
    difficulty: 'medium',
    time_seconds: 45,
  },
  {
    id: 'Q3',
    topic: 'indexing',
    question: 'Question 3',
    options: ['A', 'B', 'C', 'D'],
    answer: 2,
    difficulty: 'hard',
    time_seconds: 60,
  },
  {
    id: 'Q4',
    topic: 'indexing',
    question: 'Question 4',
    options: ['A', 'B', 'C', 'D'],
    answer: 3,
    difficulty: 'easy',
    time_seconds: 45,
  },
  {
    id: 'Q5',
    topic: 'normalization',
    question: 'Question 5',
    options: ['A', 'B', 'C', 'D'],
    answer: 0,
    difficulty: 'medium',
    // time_seconds omitted (should fallback to 60)
  },
];

const mockDataset: Dataset = {
  dataset_id: 'db_mock',
  title: 'Mock Database',
  subject: 'database',
  topics: {
    keys: 'Keys',
    indexing: 'Indexing',
    normalization: 'Normalization',
  },
  questions: mockQuestions,
};

describe('Quiz Engine', () => {
  it('shuffles arrays without modifying element set', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const shuffled = shuffleArray(input);
    expect(shuffled).toHaveLength(input.length);
    expect(shuffled.slice().sort((a, b) => a - b)).toEqual(input);
  });

  it('filters questions by topic correctly', () => {
    const { matchedQuestions } = filterQuestions([mockDataset], {
      datasetId: 'db_mock',
      subject: 'database',
      selectedTopics: ['keys'],
      difficulty: 'all',
      questionCount: 5,
    });
    expect(matchedQuestions).toHaveLength(2);
    expect(matchedQuestions.every((q) => q.topic === 'keys')).toBe(true);
  });

  it('filters questions by difficulty correctly', () => {
    const { matchedQuestions } = filterQuestions([mockDataset], {
      datasetId: 'all',
      subject: 'all',
      selectedTopics: [],
      difficulty: 'easy',
      questionCount: 5,
    });
    expect(matchedQuestions).toHaveLength(2);
    expect(matchedQuestions.every((q) => q.difficulty === 'easy')).toBe(true);
  });

  it('generates random quiz with exact requested count without duplicates', () => {
    const result = generateQuiz([mockDataset], {
      datasetId: 'all',
      subject: 'all',
      selectedTopics: [],
      difficulty: 'all',
      questionCount: 3,
    });

    expect(result.success).toBe(true);
    expect(result.questions).toHaveLength(3);
    const ids = result.questions.map((q) => q.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(3);
  });

  it('gracefully handles insufficient question counts with a warning', () => {
    const result = generateQuiz([mockDataset], {
      datasetId: 'all',
      subject: 'all',
      selectedTopics: ['normalization'],
      difficulty: 'all',
      questionCount: 10, // Only 1 exists
    });

    expect(result.success).toBe(true);
    expect(result.questions).toHaveLength(1);
    expect(result.warning).toBeDefined();
    expect(result.warning).toContain('Only 1 questions match');
  });

  it('gracefully handles 0 matching questions with an error message', () => {
    const result = generateQuiz([mockDataset], {
      datasetId: 'all',
      subject: 'all',
      selectedTopics: ['normalization'],
      difficulty: 'hard', // normalization only has medium
      questionCount: 5,
    });

    expect(result.success).toBe(false);
    expect(result.questions).toHaveLength(0);
    expect(result.error).toBeDefined();
  });

  it('calculates total time limit based on dataset recommended time_seconds', () => {
    // Q1(30) + Q2(45) + Q3(60) + Q4(45) + Q5(fallback 60) = 240 seconds
    const totalTime = calculateTotalTimeLimit(mockQuestions, 'dataset_recommended');
    expect(totalTime).toBe(240); // 4 minutes
    expect(formatDurationLabel(totalTime)).toBe('4 mins');
  });

  it('calculates total time limit for standard exam mode (60s/Q)', () => {
    const totalTime = calculateTotalTimeLimit(mockQuestions, 'standard_exam');
    expect(totalTime).toBe(5 * 60); // 300 seconds (5 mins)
    expect(formatDurationLabel(totalTime)).toBe('5 mins');
  });

  it('calculates total time limit for speed drill mode (45s/Q)', () => {
    const totalTime = calculateTotalTimeLimit(mockQuestions, 'speed_drill');
    expect(totalTime).toBe(5 * 45); // 225 seconds = 3m 45s
    expect(formatDurationLabel(totalTime)).toBe('3m 45s');
  });

  it('returns 0 for untimed mode', () => {
    const totalTime = calculateTotalTimeLimit(mockQuestions, 'untimed');
    expect(totalTime).toBe(0);
    expect(formatDurationLabel(totalTime)).toBe('Untimed');
  });
});

function makeQuestion(datasetId: string, id: string, topic: string): Question {
  return {
    id,
    topic,
    question: `${topic} ${id}`,
    options: ['A', 'B', 'C', 'D'],
    answer: 0,
    difficulty: 'easy',
    dataset_id: datasetId,
  };
}

describe('Bangladesh Bank AD mock papers', () => {
  it('gives every topic a seat before giving extras to larger banks', () => {
    const quotas = allocateTopicQuotas(
      {
        computer_networks: 15,
        digital_logic: 12,
        dbms: 10,
        data_structures_algorithms: 10,
        memory_management: 10,
        cyber_security_cryptography: 10,
        quantitative_aptitude: 10,
        operating_systems: 7,
        linux_commands: 5,
        cloud_computing: 4,
        ai_machine_learning: 4,
        data_center_infrastructure: 3,
      },
      20
    );

    expect(Object.values(quotas).reduce((sum, count) => sum + count, 0)).toBe(20);
    expect(Object.keys(quotas)).toHaveLength(12);
    expect(Object.values(quotas).every((count) => count >= 1)).toBe(true);
    expect(quotas.data_center_infrastructure).toBe(1);
    expect(quotas.linux_commands).toBe(1);
    expect(quotas.computer_networks).toBe(2);
  });

  it('keeps later papers off questions already served until a topic pool cycles', () => {
    const questions = [
      ...['A1', 'A2', 'A3', 'A4'].map((id) => makeQuestion('bb', id, 'networks')),
      ...['B1', 'B2', 'B3'].map((id) => makeQuestion('bb', id, 'os')),
      ...['C1', 'C2'].map((id) => makeQuestion('bb', id, 'logic')),
    ];
    const dataset: Dataset = {
      dataset_id: 'bangladesh_bank_ad_ict_fixture',
      title: 'BB AD fixture',
      subject: 'BB-AD-ICT',
      topics: { networks: 'Networks', os: 'OS', logic: 'Logic' },
      questions,
    };

    const first = generateBbAdMockExam([dataset], null, 5);
    const second = generateBbAdMockExam([dataset], first.nextState, 5);

    expect(first.questions).toHaveLength(5);
    expect(second.questions).toHaveLength(5);
    expect(new Set(first.questions.map((q) => q.topic)).size).toBe(3);
    expect(new Set(second.questions.map((q) => q.topic)).size).toBe(3);

    const firstKeys = new Set(first.questions.map(questionKey));
    const secondKeys = second.questions.map(questionKey);
    const overlap = secondKeys.filter((key) => firstKeys.has(key));
    // logic has only 2 questions and a quota of 1, so two papers stay disjoint.
    // os has 3 questions and a quota of 2, so the second paper must reuse one.
    expect(overlap).toHaveLength(1);
    expect(overlap[0]).toMatch(/::B[123]$/);
    expect(first.totalTimeLimitSeconds).toBe(BB_AD_TIME_LIMIT_SECONDS);
  });

  it('builds 20-question BB AD papers that cover every topic and rotate the real bank', async () => {
    const scanned = await scanDatasets();
    const topics = new Set<string>();
    for (const dataset of scanned.datasets) {
      if (!dataset.dataset_id.startsWith('bangladesh_bank_ad_ict')) continue;
      for (const question of dataset.questions) topics.add(question.topic);
    }
    expect(topics.size).toBe(12);

    let state = null;
    const papers = [];
    for (let i = 0; i < 3; i += 1) {
      const paper = generateBbAdMockExam(scanned.datasets, state, BB_AD_QUESTION_COUNT);
      expect(paper.success).toBe(true);
      expect(paper.questions).toHaveLength(BB_AD_QUESTION_COUNT);
      expect(paper.totalTimeLimitSeconds).toBe(BB_AD_TIME_LIMIT_SECONDS);
      expect(new Set(paper.questions.map(questionKey)).size).toBe(BB_AD_QUESTION_COUNT);
      expect(new Set(paper.questions.map((q) => q.topic))).toEqual(topics);
      papers.push(paper);
      state = paper.nextState;
    }

    const seen = new Set<string>();
    for (const paper of papers) {
      for (const question of paper.questions) {
        const key = questionKey(question);
        expect(seen.has(key)).toBe(false);
        seen.add(key);
      }
    }

    const fourth = generateBbAdMockExam(scanned.datasets, state, BB_AD_QUESTION_COUNT);
    const repeated = fourth.questions.filter((question) => seen.has(questionKey(question)));
    expect(new Set(repeated.map((question) => question.topic))).toEqual(
      new Set(['data_center_infrastructure', 'operating_systems'])
    );
  });
});
