import { ArrowLeft, Heart } from 'lucide-react';
import styles from './VacancyTopBar.module.css';

interface VacancyTopBarProps {
  isLiked: boolean;
  onBack: () => void;
  onToggleLike: () => void;
}

export function VacancyTopBar({ isLiked, onBack, onToggleLike }: VacancyTopBarProps) {
  return (
    <header className={styles.bar}>
      <button type="button" className={styles.button} onClick={onBack} aria-label="Назад">
        <ArrowLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`${styles.button} ${isLiked ? styles.liked : ''}`}
        onClick={onToggleLike}
        aria-label="Обране"
        aria-pressed={isLiked}
      >
        <Heart size={22} fill={isLiked ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </header>
  );
}
