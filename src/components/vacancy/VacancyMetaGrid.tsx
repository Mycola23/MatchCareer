import { VACANCY_META_EMPTY, VACANCY_META_LABELS } from '@/constants/vacancy';
import type { VacancyItem } from '@/types/matching';
import { formatDate } from '@/utils/formatters';
import styles from './VacancyMetaGrid.module.css';

interface VacancyMetaGridProps {
  vacancy: Pick<VacancyItem, keyof typeof VACANCY_META_LABELS>;
}

/** 2 колонки × 3 рядки у порядку VACANCY_META_LABELS */
export function VacancyMetaGrid({ vacancy }: VacancyMetaGridProps) {
  const values: Record<keyof typeof VACANCY_META_LABELS, string> = {
    city: vacancy.city,
    salaryRange: vacancy.salaryRange,
    employment: vacancy.employment,
    experienceLabel: vacancy.experienceLabel,
    schedule: vacancy.schedule,
    publishedAt: formatDate(vacancy.publishedAt),
  };
  const keys = Object.keys(VACANCY_META_LABELS) as Array<keyof typeof VACANCY_META_LABELS>;

  return (
    <dl className={styles.grid}>
      {keys.map((key) => (
        <div key={key}>
          <dt className={styles.label}>{VACANCY_META_LABELS[key]}</dt>
          <dd className={styles.value}>{values[key] || VACANCY_META_EMPTY}</dd>
        </div>
      ))}
    </dl>
  );
}
