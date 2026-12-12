import { Link } from 'react-router-dom';
import { PROFILE_COPY } from '@/constants/account';
import { ROUTES } from '@/constants/routes';
import styles from './ProfileStats.module.css';

interface ProfileStatsProps {
  favoritesCount: number;
  applicationsCount: number;
}

/** Клікабельні лічильники «Обраного» та відгуків */
export function ProfileStats({ favoritesCount, applicationsCount }: ProfileStatsProps) {
  const stats = [
    { to: ROUTES.FAVORITES, label: PROFILE_COPY.favorites, value: favoritesCount },
    { to: ROUTES.APPLICATIONS, label: PROFILE_COPY.applications, value: applicationsCount },
  ];

  return (
    <div className={styles.grid}>
      {stats.map(({ to, label, value }) => (
        <Link key={to} to={to} className={styles.card}>
          <span className={styles.value}>{value}</span>
          <span className={styles.label}>{label}</span>
        </Link>
      ))}
    </div>
  );
}
