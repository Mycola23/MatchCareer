import { PARAMETER_IDS, SCORING } from '@/constants/quiz';
import type {
  CareerDnaResult,
  InterestScores,
  QuizAnswers,
  QuizOption,
  QuizQuestion,
  RankedParameter,
} from '@/types/quiz';

export function findSelectedOption(question: QuizQuestion, optionId: string | undefined): QuizOption | undefined {
  return optionId === undefined ? undefined : question.options.find((option) => option.id === optionId);
}

/**
 * Career DNA за формулою з career_match_quiz.json:
 *   S[p] = 50 + 25 * Σ(q.question_weight * option.effects[p], q.parameter === p) / Σ(q.question_weight, q.parameter === p)
 *
 * completion_rule: якщо хоч на одне питання немає валідної відповіді — `null`
 * (пропущені відповіді НЕ вважаються нейтральними).
 */
export function calculateCareerDna(
  questions: readonly QuizQuestion[],
  answers: QuizAnswers,
): InterestScores | null {
  if (questions.length === 0) return null;

  const selected: Array<{ question: QuizQuestion; option: QuizOption }> = [];
  for (const question of questions) {
    const option = findSelectedOption(question, answers[question.id]);
    if (!option) return null;
    selected.push({ question, option });
  }

  const scores = {} as InterestScores;
  for (const parameter of PARAMETER_IDS) {
    let weightedEffects = 0;
    let weightsTotal = 0;
    for (const { question, option } of selected) {
      if (question.parameter !== parameter) continue;
      weightedEffects += question.question_weight * option.effects[parameter];
      weightsTotal += question.question_weight;
    }
    // weightsTotal === 0 можливий лише для скороченого JSON без питань цього напряму
    scores[parameter] =
      weightsTotal === 0 ? SCORING.NEUTRAL : SCORING.NEUTRAL + (SCORING.FACTOR * weightedEffects) / weightsTotal;
  }
  return scores;
}

/** Відображуваний відсоток: найближче ціле, half up. Лише для UI. */
export function toDisplayPercent(rawScore: number): number {
  return Math.round(rawScore);
}

/**
 * Сортування за rawScore DESC (за рівності — порядок PARAMETER_IDS, стабільно).
 * hasEqualScores = лідер не єдиний → «домінантного напряму немає».
 */
export function buildCareerDnaResult(scores: InterestScores): CareerDnaResult {
  const ranked: RankedParameter[] = PARAMETER_IDS.map((parameter) => ({
    parameter,
    rawScore: scores[parameter],
    displayPercent: toDisplayPercent(scores[parameter]),
  })).sort((a, b) => b.rawScore - a.rawScore);

  const hasEqualScores =
    ranked.length > 1 && Math.abs(ranked[0].rawScore - ranked[1].rawScore) < SCORING.EQUAL_TOLERANCE;

  return { ranked, hasEqualScores };
}
