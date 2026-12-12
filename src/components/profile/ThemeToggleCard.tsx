import { Snowflake } from 'lucide-react';
import { useId } from 'react';
import { PROFILE_COPY } from '@/constants/account';
import styles from './ThemeToggleCard.module.css';

interface ThemeToggleCardProps {
  isChristmas: boolean;
  onToggle: () => void;
}

export function ThemeToggleCard({ isChristmas, onToggle }: ThemeToggleCardProps) {
  const titleId = useId();

  return (
    <section className={styles.card}>
      <Snowflake className={styles.icon} size={24} aria-hidden="true" />
      <h2 id={titleId} className={styles.title}>
        {PROFILE_COPY.christmasTheme}
      </h2>
      <button
        type="button"
        role="switch"
        aria-checked={isChristmas}
        aria-labelledby={titleId}
        className={styles.switch}
        onClick={onToggle}
      >
        <span className={styles.track}>
          <span className={styles.thumb} />
        </span>
      </button>
    </section>
  );
}
