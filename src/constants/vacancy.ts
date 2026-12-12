import type { BadgeVariant } from '@/components/ui/Badge';
import type { MatchTier } from '@/types/matching';
import type { VacancyViewState } from '@/types/vacancy';

export const VACANCY_STATUS_BADGES: Record<VacancyViewState, { label: string; variant: BadgeVariant }> = {
  open: { label: 'Активна', variant: 'success' },
  applied: { label: 'Надіслано', variant: 'primary' },
  closed: { label: 'Вакансія закрита', variant: 'neutral' },
};

export const MATCH_TIER_BADGES: Record<MatchTier, BadgeVariant> = {
  high: 'lime',
  medium: 'primary',
  base: 'neutral',
};

export const VACANCY_META_LABELS = {
  city: 'Локація',
  salaryRange: 'Зарплата',
  employment: 'Зайнятість',
  experienceLabel: 'Досвід',
  schedule: 'Графік',
  publishedAt: 'Опубліковано',
} as const;

/** Показується замість порожнього значення характеристики */
export const VACANCY_META_EMPTY = '—';

export const VACANCY_SECTION_TITLES = {
  about: 'Про компанію',
  duties: 'Що ти будеш робити',
} as const;

export const VACANCY_ACTION_LABELS = {
  apply: 'Відгукнутися на вакансію',
  applied: 'Відгук уже надіслано',
  closed: 'Ця вакансія вже закрита.',
  backToReels: 'Повернутися до відео',
  otherVacancies: 'Переглянути інші професії',
} as const;
