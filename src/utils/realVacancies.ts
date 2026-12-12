import type { RealVacancyRecord } from '@/types/realVacancy';

/**
 * Дістає записи вакансій з real_vacancies.json незалежно від обгортки:
 * простий масив або масив усередині обʼєкта (наприклад, { "vacancies": [...] }).
 */
export function collectRealVacancyRecords(data: unknown): RealVacancyRecord[] {
  if (Array.isArray(data)) return data.flatMap(collectRealVacancyRecords);
  if (typeof data !== 'object' || data === null) return [];
  if ('vacancy_id' in data) return [data as RealVacancyRecord];
  return Object.values(data).flatMap(collectRealVacancyRecords);
}
