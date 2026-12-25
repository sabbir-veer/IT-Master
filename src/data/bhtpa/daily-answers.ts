import { DAILY_ANSWERS_PART1, DailyAnswerEntry } from './daily-answers-part1';
import { DAILY_ANSWERS_PART2 } from './daily-answers-part2';

export type { DailyAnswerEntry, DailyAnswerSection } from './daily-answers-part1';

export const DAILY_ANSWERS: Record<string, DailyAnswerEntry> = {
  ...DAILY_ANSWERS_PART1,
  ...DAILY_ANSWERS_PART2,
};
