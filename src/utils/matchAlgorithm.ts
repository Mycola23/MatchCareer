import { FEED_ELIGIBLE_STATUS, MATCH_RULES, MATCH_THRESHOLDS } from '@/constants/matchWeights';
import { PARAMETER_IDS } from '@/constants/quiz';
import type { MatchTier, RankedVacancy, VacancyItem } from '@/types/matching';
import type { InterestScores, ParameterMap } from '@/types/quiz';

/** Усі 6 ключів, числа скінченні в [0, 100], сума === 100 (±1e-8) */
export function validateInterestWeights(weights: Partial<ParameterMap> | undefined): weights is ParameterMap {
  if (!weights) return false;

  let sum = 0;
  for (const parameter of PARAMETER_IDS) {
    const value = weights[parameter];
    if (typeof value !== 'number' || !Number.isFinite(value)) return false;
    if (value < MATCH_RULES.WEIGHT_MIN || value > MATCH_RULES.WEIGHT_MAX) return false;
    sum += value;
  }
  return Math.abs(sum - MATCH_RULES.WEIGHT_SUM) <= MATCH_RULES.WEIGHT_SUM_TOLERANCE;
}

/** matchScore = Σ(S[p] * weights[p]) / 100 — на неокруглених S[p] */
export function calculateMatchScore(scores: InterestScores, weights: ParameterMap): number {
  let total = 0;
  for (const parameter of PARAMETER_IDS) {
    total += scores[parameter] * weights[parameter];
  }
  return total / MATCH_RULES.WEIGHT_SUM;
}

export function getMatchTier(score: number): MatchTier {
  if (score >= MATCH_THRESHOLDS.HIGH) return 'high';
  if (score >= MATCH_THRESHOLDS.MEDIUM) return 'medium';
  return 'base';
}

/** % відповідності однієї вакансії; без профілю або з невалідними вагами — `null` */
export function calculateVacancyMatch(scores: InterestScores | null, vacancy: VacancyItem): RankedVacancy {
  if (scores === null || !validateInterestWeights(vacancy.interestWeights)) {
    return { vacancy, matchScore: null, matchTier: null };
  }
  const matchScore = calculateMatchScore(scores, vacancy.interestWeights);
  return { vacancy, matchScore, matchTier: getMatchTier(matchScore) };
}

/** Лексикографічне порівняння id (не залежить від локалі) */
function compareIds(a: string, b: string): number {
  if (a < b) return -1;
  return a > b ? 1 : 0;
}

function toTimestamp(iso: string): number {
  const time = Date.parse(iso);
  return Number.isFinite(time) ? time : Number.NEGATIVE_INFINITY;
}

function byPublishedDescThenId(a: VacancyItem, b: VacancyItem): number {
  const diff = toTimestamp(b.publishedAt) - toTimestamp(a.publishedAt);
  return diff !== 0 && !Number.isNaN(diff) ? diff : compareIds(a.id, b.id);
}

/**
 * Стрічка Reels.
 * - лише `active` і не пропущені;
 * - `scores === null` (тест не пройдено): без matchScore, publishedAt DESC → id ASC;
 * - є профіль: matchScore DESC (неокруглений) → id ASC; вакансії з невалідними вагами
 *   не рахуються й ідуть після відсортованих.
 */
export function getRankedReelsFeed(
  scores: InterestScores | null,
  vacancies: readonly VacancyItem[],
  dismissedIds: readonly string[] = [],
): RankedVacancy[] {
  const dismissed = new Set(dismissedIds);
  const eligible = vacancies.filter(vacancy => vacancy.status === FEED_ELIGIBLE_STATUS && !dismissed.has(vacancy.id));

  if (scores === null) {
    return [...eligible].sort(byPublishedDescThenId).map(vacancy => ({ vacancy, matchScore: null, matchTier: null }));
  }

  const scored: Array<{ vacancy: VacancyItem; matchScore: number }> = [];
  const invalid: VacancyItem[] = [];

  for (const vacancy of eligible) {
    if (validateInterestWeights(vacancy.interestWeights)) {
      scored.push({ vacancy, matchScore: calculateMatchScore(scores, vacancy.interestWeights) });
    } else {
      invalid.push(vacancy);
    }
  }

  scored.sort((a, b) => b.matchScore - a.matchScore || compareIds(a.vacancy.id, b.vacancy.id));
  invalid.sort((a, b) => compareIds(a.id, b.id));

  return [
    ...scored.map(({ vacancy, matchScore }) => ({ vacancy, matchScore, matchTier: getMatchTier(matchScore) })),
    ...invalid.map(vacancy => ({ vacancy, matchScore: null, matchTier: null })),
  ];
}
