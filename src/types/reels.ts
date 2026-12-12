export type SwipeDirection = 'left' | 'right';

/** Локальні фільтри стрічки (не залежать від результату тесту) */
export interface ReelsFilters {
  /** `null` — усі міста */
  city: string | null;
  noExperienceOnly: boolean;
}
