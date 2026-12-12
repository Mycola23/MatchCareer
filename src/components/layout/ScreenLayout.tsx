import { useEffect, type ReactNode } from 'react';
import styles from './ScreenLayout.module.css';

interface ScreenLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Спільний каркас екранів зі світлою навігацією: відступи та заголовок */
export function ScreenLayout({ title, subtitle, children }: ScreenLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.screen}>
      <header>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </header>
      {children}
    </div>
  );
}
