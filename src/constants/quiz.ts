import type { ParameterId } from '@/types/quiz';

export const PARAMETER_IDS: readonly ParameterId[] = [
  'human',
  'technical',
  'symbolic',
  'artistic',
  'nature',
  'digital',
];

/** S[p] = NEUTRAL + FACTOR * Σ(w·effect) / Σw  (формула з career_match_quiz.json) */
export const SCORING = {
  NEUTRAL: 50,
  FACTOR: 25,
  /** Допуск порівняння сирих балів (рівність лідерів) */
  EQUAL_TOLERANCE: 1e-8,
} as const;

export const QUIZ_COPY = {
  categoryBadge: 'Шкала від 1 до 5',
  choosePrompt: (min: string, max: string) => `Обери число від ${min} до ${max}`,
  next: 'Далі',
  finish: 'Дізнатися результат',
  back: 'Назад',
} as const;
