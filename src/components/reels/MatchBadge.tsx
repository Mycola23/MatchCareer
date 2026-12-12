import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import type { MatchTier } from '@/types/matching';
import styles from './MatchBadge.module.css';

interface MatchBadgeProps {
  matchScore: number | null;
  matchTier: MatchTier | null;
  hasCompletedTest: boolean;
}

/** % відповідності інтересам або запрошення пройти тест */
export function MatchBadge({ matchScore, matchTier, hasCompletedTest }: MatchBadgeProps) {
  if (matchScore !== null) {
    return (
      <span className={`${styles.badge} ${styles[matchTier ?? 'base']}`}>
        Відповідність інтересам: {Math.round(matchScore)}%
      </span>
    );
  }

  // Тест пройдено, але ваги вакансії невалідні — нічого не показуємо
  if (hasCompletedTest) return null;

  return (
    <Link className={`${styles.badge} ${styles.invite}`} to={ROUTES.QUIZ}>
      Пройди тест для % відповідності →
    </Link>
  );
}
