import { Badge } from '@/components/ui/Badge';
import { CompanyAvatar } from '@/components/ui/CompanyAvatar';
import { MATCH_TIER_BADGES, VACANCY_STATUS_BADGES } from '@/constants/vacancy';
import type { MatchTier } from '@/types/matching';
import type { VacancyViewState } from '@/types/vacancy';
import styles from './VacancyHero.module.css';

interface VacancyHeroProps {
  companyName: string;
  logoUrl?: string;
  title: string;
  viewState: VacancyViewState;
  matchScore: number | null;
  matchTier: MatchTier | null;
  tags: readonly string[];
}

export function VacancyHero({
  companyName,
  logoUrl,
  title,
  viewState,
  matchScore,
  matchTier,
  tags,
}: VacancyHeroProps) {
  const status = VACANCY_STATUS_BADGES[viewState];

  return (
    <section className={styles.hero}>
      <div className={styles.company}>
        <CompanyAvatar companyName={companyName} logoUrl={logoUrl} size="md" />
        <span className={styles.companyName}>{companyName}</span>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <h1 className={styles.title}>{title}</h1>

      {matchScore !== null && (
        <div>
          <Badge variant={MATCH_TIER_BADGES[matchTier ?? 'base']}>
            Відповідність інтересам: {Math.round(matchScore)}%
          </Badge>
        </div>
      )}

      {tags.length > 0 && (
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
