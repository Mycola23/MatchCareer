import type { ParameterMap } from './quiz';

export type VacancyStatus = 'active' | 'closed' | 'paused';

/** UI-поля вакансії для екранів B07–B15 (не є частиною career_match_quiz.json) */
export interface VacancyUiDetails {
  companyName: string;
  city: string;
  salaryRange: string;
  employment: string;
  experienceLabel: string;
  schedule: string;
  aboutCompany: string;
  duties: string[];
  tags: string[];
  videoUrl: string;
  posterUrl: string;
  companySubtitle?: string;
  companyLogoLink?: string;
  reelLink?: string;
  /** Коротший текст зарплати для карток */
  salaryCardLabel?: string;
  contactPhone?: string;
  expectations?: string[];
}

export interface VacancyItem extends VacancyUiDetails {
  id: string;
  companyId: string;
  reelId: string;
  title: string;
  status: VacancyStatus;
  /** Профіль задач вакансії: 6 ключів, кожен 0..100, сума = 100 */
  interestWeights: ParameterMap;
  publishedAt: string; // ISO
  isDemo: boolean;
}

export type MatchTier = 'high' | 'medium' | 'base';

export interface RankedVacancy {
  vacancy: VacancyItem;
  /** Неокруглений 0..100. `null` — тест не пройдено або невалідні ваги вакансії */
  matchScore: number | null;
  matchTier: MatchTier | null;
}
