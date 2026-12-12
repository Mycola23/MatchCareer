import { MEDIA_PATH_ALIASES } from '@/constants/media';
import type { VacancyItem } from '@/types/matching';
import type { DemoVacancyRecord } from '@/types/quizSpec';
import type { RealVacancyRecord } from '@/types/realVacancy';
import { collectRealVacancyRecords } from '@/utils/realVacancies';
import realVacancies from './real_vacancies.json';
import { FALLBACK_VACANCY_DETAILS, VACANCY_UI_DETAILS } from './vacancyDetails';

const resolveMediaPath = (path = '') => MEDIA_PATH_ALIASES[path] ?? path;

/** demo_vacancies з career_match_quiz.json + UI-деталі; використовується в check:quiz */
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
    companyLogoLink: resolveMediaPath(record.company_logo_link),
    reelLink: resolveMediaPath(record.reel_link),
  };
}

export function realVacancyToItem(record: RealVacancyRecord): VacancyItem {
  const reelLink = resolveMediaPath(record.reel_link);

  return {
    id: record.vacancy_id,
    companyId: record.company_id,
    companyName: record.company_name,
    companySubtitle: record.company_subtitle,
    companyLogoLink: resolveMediaPath(record.company_logo_link),
    reelId: record.reel_id,
    reelLink,
    videoUrl: reelLink,
    posterUrl: '',
    title: record.title,
    city: record.city,
    status: record.status,
    salaryRange: record.salary_range,
    salaryCardLabel: record.salary_card_label,
    employment: record.employment,
    experienceLabel: record.experience_label,
    schedule: record.schedule,
    tags: record.tags ?? [],
    aboutCompany: [record.about_company ?? []].flat().join('\n'),
    duties: record.duties ?? [],
    expectations: record.expectations,
    contactPhone: record.contact_phone,
    interestWeights: record.interest_weights,
    publishedAt: record.published_at,
    isDemo: record.is_demo,
  };
}

/** Вакансії стрічки = real_vacancies.json */
export const MOCK_VACANCIES: VacancyItem[] = collectRealVacancyRecords(realVacancies).map(realVacancyToItem);

/**
 * Закрита вакансія для демонстрації B15 (/vacancy/demo_closed): копія першої зі стрічки.
 * Не входить у MOCK_VACANCIES, тому в стрічці її немає.
 */
const CLOSED_DEMO_VACANCY: VacancyItem = { ...MOCK_VACANCIES[0], id: 'demo_closed', status: 'closed' };

/** Для пошуку за :id з URL */
export const VACANCIES_BY_URL: VacancyItem[] = [...MOCK_VACANCIES, CLOSED_DEMO_VACANCY];
