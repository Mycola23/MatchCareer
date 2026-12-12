import { useParams } from 'react-router-dom';
import { MOCK_VACANCIES } from '@/mocks/vacancies';
import type { VacancyItem } from '@/types/matching';

/** Вакансія за :id з URL. `undefined` → неіснуючий id (сторінка показує fallback) */
export function useVacancy(): VacancyItem | undefined {
  const { id } = useParams<{ id: string }>();
  return MOCK_VACANCIES.find((vacancy) => vacancy.id === id);
}
