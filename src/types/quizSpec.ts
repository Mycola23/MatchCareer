import type { ParameterMap, QuizParameter, QuizQuestion } from './quiz';
import type { VacancyStatus } from './matching';

/** Форма файлу career_match_quiz.json (структуру JSON не змінюємо) */
export interface DemoVacancyRecord {
  vacancy_id: string;
  title: string;
  company_id: string;
  reel_id: string;
  status: VacancyStatus;
  is_demo: boolean;
  interest_weights: ParameterMap;
  published_at: string;
  company_logo_link?: string;
  reel_link?: string;
}

export interface QuizTestCase {
  id: string;
  based_on?: string;
  answers?: Record<string, string>;
  vacancy_overrides?: Array<{ vacancy_id: string; status: VacancyStatus }>;
  expected_interest_scores?: ParameterMap;
  expected_ranked_vacancies?: Array<{ vacancy_id: string; title: string; match_score: number }>;
}

export interface QuizUiSpec {
  registration_required: boolean;
  optional_test: boolean;
  instructions: string;
  estimated_minutes: number;
  question_count: number;
  one_question_per_screen: boolean;
  show_progress: boolean;
  result_disclaimer: string;
}

export interface QuizSpec {
  schema_version: string;
  id: string;
  locale: string;
  title: string;
  purpose: string;
  methodology: { basis: string; validation_status: string; official_mon_test: boolean };
  ui: QuizUiSpec;
  parameters: QuizParameter[];
  questions: QuizQuestion[];
  scoring: {
    answer_effect_range: [number, number];
    parameter_score_range: [number, number];
    question_weight_default: number;
    formula: string;
    completion_rule: string;
    missing_answers: string;
    result_order: string;
    rounding: string;
  };
  matching: {
    entity: string;
    one_reel_per_vacancy: boolean;
    vacancy_weights_unit: string;
    formula: string;
    sort: string[];
    eligible_statuses: string[];
    no_test: string;
    swipe_behavior: { left: string; right: string };
    display_label: string;
  };
  demo_vacancies: DemoVacancyRecord[];
  test_cases: QuizTestCase[];
}
