import { useParams } from 'react-router-dom';
import { VACANCIES_BY_URL } from '@/mocks/vacancies';
import type { VacancyItem } from '@/types/matching';

/** Вакансія за :id з URL. `undefined` → неіснуючий id (сторінка показує fallback) */
export function useVacancy(): VacancyItem | undefined {
  const { id } = useParams<{ id: string }>();
  return VACANCIES_BY_URL.find((vacancy) => vacancy.id === id);
}
