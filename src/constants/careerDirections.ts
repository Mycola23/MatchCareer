import { QUIZ_PARAMETERS } from '@/mocks/quizQuestions';
import { PARAMETER_IDS } from '@/constants/quiz';
import type { ParameterId, QuizParameter } from '@/types/quiz';

/**
 * Напрями Career DNA. Назви й описи беруться з `parameters` у career_match_quiz.json
 * (єдине джерело правди), тут лише зручний доступ за id.
 */
export const CAREER_DIRECTIONS = Object.fromEntries(QUIZ_PARAMETERS.map(parameter => [parameter.id, parameter])) as Record<
  ParameterId,
  QuizParameter
>;

/** Порядок напрямів для стабільного відображення (збігається з PARAMETER_IDS) */
export const CAREER_DIRECTION_IDS: readonly ParameterId[] = PARAMETER_IDS;

export const getCareerDirection = (id: ParameterId): QuizParameter => CAREER_DIRECTIONS[id];
