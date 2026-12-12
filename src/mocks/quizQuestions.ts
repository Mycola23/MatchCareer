import type { QuizParameter, QuizQuestion } from '@/types/quiz';
import type { QuizSpec } from '@/types/quizSpec';
import quizJson from './career_match_quiz.json';

/** Єдине джерело правди: питання, відповіді, ваги, тексти — з career_match_quiz.json */
export const QUIZ_SPEC = quizJson as unknown as QuizSpec;

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = QUIZ_SPEC.questions;
export const QUIZ_PARAMETERS: readonly QuizParameter[] = QUIZ_SPEC.parameters;
export const QUIZ_UI = QUIZ_SPEC.ui;

/** Кількість питань береться з даних (24 у повному JSON), а не з константи */
export const QUIZ_QUESTION_COUNT = QUIZ_QUESTIONS.length;

export const QUIZ_PARAMETERS_BY_ID = Object.fromEntries(
  QUIZ_PARAMETERS.map((parameter) => [parameter.id, parameter]),
) as Record<QuizParameter['id'], QuizParameter>;
