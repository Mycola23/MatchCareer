import type { ReactNode } from 'react';
import styles from './ReelsEmptyState.module.css';

interface ReelsEmptyStateProps {
  title: string;
  hint: string;
  /** Кнопки дій */
  children: ReactNode;
}

export function ReelsEmptyState({ title, hint, children }: ReelsEmptyStateProps) {
  return (
    <section className={styles.empty}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.hint}>{hint}</p>
      <div className={styles.actions}>{children}</div>
    </section>
  );
}
