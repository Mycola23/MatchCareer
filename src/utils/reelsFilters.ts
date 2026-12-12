import { FEED_ELIGIBLE_STATUS } from '@/constants/matchWeights';
import { NO_EXPERIENCE_TAG } from '@/constants/reels';
import type { RankedVacancy, VacancyItem } from '@/types/matching';
import type { ReelsFilters } from '@/types/reels';

export function hasActiveFilters(filters: ReelsFilters): boolean {
  return filters.city !== null || filters.noExperienceOnly;
}

/** Фільтрує стрічку, зберігаючи порядок ранжування */
export function applyReelsFilters(feed: readonly RankedVacancy[], filters: ReelsFilters): RankedVacancy[] {
  return feed.filter(
    ({ vacancy }) =>
      (filters.city === null || vacancy.city === filters.city) && (!filters.noExperienceOnly || vacancy.tags.includes(NO_EXPERIENCE_TAG)),
  );
}

/** Унікальні міста активних вакансій за абеткою */
export function getAvailableCities(vacancies: readonly VacancyItem[]): string[] {
  const cities = vacancies.filter(vacancy => vacancy.status === FEED_ELIGIBLE_STATUS && vacancy.city !== '').map(vacancy => vacancy.city);
  return [...new Set(cities)].sort((a, b) => a.localeCompare(b, 'uk'));
}
