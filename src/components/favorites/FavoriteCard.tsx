import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { CompanyAvatar } from '@/components/ui/CompanyAvatar';
import { FAVORITES_COPY } from '@/constants/account';
import { buildVacancyPath } from '@/constants/routes';
import { MATCH_TIER_BADGES, VACANCY_STATUS_BADGES } from '@/constants/vacancy';
import type { RankedVacancy } from '@/types/matching';
import type { VacancyViewState } from '@/types/vacancy';
import styles from './FavoriteCard.module.css';

interface FavoriteCardProps {
  item: RankedVacancy;
  viewState: VacancyViewState;
  onRemove: () => void;
}

/**
 * Посилання в заголовку розтягнуте на всю картку. Кнопка-серце лежить поверх нього
 * і не є його нащадком, тому її клік не відкриває вакансію.
 */
export function FavoriteCard({ item: { vacancy, matchScore, matchTier }, viewState, onRemove }: FavoriteCardProps) {
  const status = VACANCY_STATUS_BADGES[viewState];

  return (
    <article className={styles.card}>
      <div className={styles.company}>
        <CompanyAvatar companyName={vacancy.companyName} logoUrl={vacancy.companyLogoLink} />
        <span className={styles.companyName}>{vacancy.companyName}</span>
        <button type="button" className={styles.heart} onClick={onRemove} aria-label={FAVORITES_COPY.remove}>
          <Heart size={20} fill="currentColor" aria-hidden="true" />
        </button>
      </div>

      <h2 className={styles.title}>
        <Link className={styles.link} to={buildVacancyPath(vacancy.id)}>
          {vacancy.title}
        </Link>
      </h2>

      <p className={styles.meta}>{[vacancy.city, vacancy.salaryCardLabel || vacancy.salaryRange].filter(Boolean).join(' · ')}</p>

      <div className={styles.badges}>
        <Badge variant={status.variant}>{status.label}</Badge>
        {matchScore !== null && (
          <Badge variant={MATCH_TIER_BADGES[matchTier ?? 'base']}>
            Відповідність інтересам: {Math.round(matchScore)}%
          </Badge>
        )}
      </div>
    </article>
  );
}
