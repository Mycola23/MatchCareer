export type ParameterId = 'human' | 'technical' | 'symbolic' | 'artistic' | 'nature' | 'digital';

/** Числове значення для кожного з 6 напрямів (ефекти відповіді, ваги вакансії, бали профілю) */
export type ParameterMap = Record<ParameterId, number>;

/** Профіль інтересів: сирі (неокруглені) бали S[p] у діапазоні 0..100 */
export type InterestScores = ParameterMap;

export interface QuizParameter {
  id: ParameterId;
  label: string;
  description: string;
  origin: string;
}

export interface QuizOption {
  id: string; // '1'..'5'
  label: string;
  value: number; // -2..2
  effects: ParameterMap;
}

export interface QuizQuestion {
  id: string; // 'q01'..'q24'
  type: 'single_select';
  text: string;
  parameter: ParameterId;
  question_weight: number;
  options: QuizOption[];
}

/** Відповіді: questionId ('q01') → optionId ('1'..'5') */
export type QuizAnswers = Record<string, string>;

export interface RankedParameter {
  parameter: ParameterId;
  rawScore: number; // для сортування й матчингу
  displayPercent: number; // Math.round(rawScore) — лише для UI
}

export interface CareerDnaResult {
  ranked: RankedParameter[]; // rawScore DESC
  /** true → лідер не єдиний (немає домінантного напряму) */
  hasEqualScores: boolean;
}
