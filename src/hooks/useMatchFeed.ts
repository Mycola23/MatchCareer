import { useMemo } from 'react';
import { MOCK_VACANCIES } from '@/mocks/vacancies';
import { selectCareerDna, selectDismissedIds } from '@/store/selectors';
import type { RankedVacancy } from '@/types/matching';
import { getRankedReelsFeed } from '@/utils/matchAlgorithm';
import { useAppSelector } from './useAppSelector';

/** Ранжована стрічка Reels: active без пропущених; з тестом — за matchScore, без — за датою */
export function useMatchFeed(): RankedVacancy[] {
  const careerDna = useAppSelector(selectCareerDna);
  const dismissedIds = useAppSelector(selectDismissedIds);

  return useMemo(() => getRankedReelsFeed(careerDna, MOCK_VACANCIES, dismissedIds), [careerDna, dismissedIds]);
}
