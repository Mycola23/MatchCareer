import { useMemo } from 'react';
import { VACANCIES_BY_URL } from '@/mocks/vacancies';
import { selectLikedIds } from '@/store/selectors';
import type { VacancyItem } from '@/types/matching';
import { useAppSelector } from './useAppSelector';

/**
 * Вакансії з «Обраного», останні збережені — першими. Той самий список, що й за :id з URL,
 * тож закрита вакансія теж відображається. Невідомі id пропускаються.
 */
export function useFavoriteVacancies(): VacancyItem[] {
  const likedIds = useAppSelector(selectLikedIds);

  return useMemo(
    () => [...likedIds].reverse().flatMap((id) => VACANCIES_BY_URL.find((vacancy) => vacancy.id === id) ?? []),
    [likedIds],
  );
}
