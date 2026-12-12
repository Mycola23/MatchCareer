import type { ReelsFilters } from '@/types/reels';

/** Пороги жесту, px */
export const SWIPE = {
  /** Рух, після якого натискання вважається перетягуванням */
  DRAG_SLOP: 8,
  /** Від цього зсуву показується штамп напрямку */
  INDICATOR_THRESHOLD: 70,
  /** Відпускання далі цього зсуву виконує дію */
  COMMIT_THRESHOLD: 80,
  /** Зсув на 1 градус нахилу */
  PX_PER_DEGREE: 20,
  MAX_ROTATION_DEG: 12,
} as const;

/** Тривалість вильоту картки; збігається з --duration-reel-exit */
export const REEL_EXIT_MS = 220;

export const NO_EXPERIENCE_TAG = 'Без досвіду';

export const DEFAULT_REELS_FILTERS: ReelsFilters = {
  city: null,
  noExperienceOnly: false,
};
