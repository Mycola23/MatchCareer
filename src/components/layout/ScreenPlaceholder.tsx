import type { ReactNode } from 'react';
import styles from './ScreenPlaceholder.module.css';

interface ScreenPlaceholderProps {
  title: string;
  screenIds: string;
  hint?: string;
  children?: ReactNode;
}

/** Тимчасова обгортка сторінок-заглушок. Замінюється реальним UI на наступних кроках. */
export function ScreenPlaceholder({ title, screenIds, hint, children }: ScreenPlaceholderProps) {
  return (
    <section className={styles.screen}>
      <span className={styles.screenIds}>Екрани {screenIds}</span>
      <h1 className={styles.title}>{title}</h1>
      {hint && <p className={styles.hint}>{hint}</p>}
      {children && <div className={styles.body}>{children}</div>}
    </section>
  );
}
