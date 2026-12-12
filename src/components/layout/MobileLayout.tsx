import type { ReactNode } from 'react';
import { BottomNav, type BottomNavVariant } from './BottomNav';
import styles from './MobileLayout.module.css';

interface MobileLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
  navVariant?: BottomNavVariant;
}

/** Центрований мобільний контейнер (max-width 430px) + опціональна нижня навігація */
export function MobileLayout({ children, showBottomNav = false, navVariant = 'light' }: MobileLayoutProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.shell}>
        <main className={`${styles.content} ${showBottomNav ? styles.withNav : ''}`}>{children}</main>
        {showBottomNav && <BottomNav variant={navVariant} />}
      </div>
    </div>
  );
}
