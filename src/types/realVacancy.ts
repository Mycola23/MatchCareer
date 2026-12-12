import type { ParameterMap } from './quiz';
import type { VacancyStatus } from './matching';

/** Один запис src/mocks/real_vacancies.json */
export interface RealVacancyRecord {
  vacancy_id: string;
  company_id: string;
  company_name: string;
  company_subtitle?: string;
  company_logo_link?: string;
  reel_id: string;
  reel_link?: string;
  title: string;
  city: string;
  status: VacancyStatus;
  is_demo: boolean;
  salary_range: string;
  salary_card_label?: string;
  employment: string;
  experience_label: string;
  schedule: string;
  published_at: string;
  tags?: string[];
  about_company?: string[] | string;
  duties?: string[];
  expectations?: string[];
  contact_phone?: string;
  interest_weights: ParameterMap;
}
