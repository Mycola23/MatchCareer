import type { VacancyItem } from '@/types/matching';
import type { DemoVacancyRecord } from '@/types/quizSpec';
import { QUIZ_SPEC } from './quizQuestions';
import { FALLBACK_VACANCY_DETAILS, VACANCY_UI_DETAILS } from './vacancyDetails';

export function toVacancyItem(record: DemoVacancyRecord): VacancyItem {
  return {
    ...(VACANCY_UI_DETAILS[record.vacancy_id] ?? FALLBACK_VACANCY_DETAILS),
    id: record.vacancy_id,
    companyId: record.company_id,
    reelId: record.reel_id,
    title: record.title,
    status: record.status,
    interestWeights: record.interest_weights,
    publishedAt: record.published_at,
    isDemo: record.is_demo,
  };
}

/** Усі вакансії = demo_vacancies з career_match_quiz.json + UI-деталі */
export const MOCK_VACANCIES: VacancyItem[] = QUIZ_SPEC.demo_vacancies.map(toVacancyItem);

/**
 * Закрита вакансія для демонстрації B15 (/vacancy/demo_closed): копія першої з JSON.
 * Не входить у MOCK_VACANCIES, тому не впливає на стрічку та check:quiz.
 */
const CLOSED_DEMO_VACANCY: VacancyItem = { ...MOCK_VACANCIES[0], id: 'demo_closed', status: 'closed' };

/** Для пошуку за :id з URL */
export const VACANCIES_BY_URL: VacancyItem[] = [...MOCK_VACANCIES, CLOSED_DEMO_VACANCY];
