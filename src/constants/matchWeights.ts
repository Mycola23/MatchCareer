/** Правила валідації ваг вакансії (interest_weights) */
export const MATCH_RULES = {
  WEIGHT_MIN: 0,
  WEIGHT_MAX: 100,
  WEIGHT_SUM: 100,
  WEIGHT_SUM_TOLERANCE: 1e-8,
} as const;

/** Пороги підсвітки % у Reels (UI, не частина формули) */
export const MATCH_THRESHOLDS = {
  HIGH: 75,
  MEDIUM: 50,
} as const;

/** Статуси, що потрапляють у стрічку */
export const FEED_ELIGIBLE_STATUS = 'active';
