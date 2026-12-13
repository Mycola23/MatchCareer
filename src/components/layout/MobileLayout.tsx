import type { ReactNode } from 'react';
import { useAppSelector } from '@/hooks/useAppSelector';
import { selectIsChristmasTheme, selectIsPundykOpen } from '@/store/selectors';
import { BottomNav, type BottomNavVariant } from './BottomNav';
import { ChristmasOverlay } from './ChristmasOverlay';
import { PundykLikesOverlay } from './PundykLikesOverlay';
import styles from './MobileLayout.module.css';

interface MobileLayoutProps {
  children: ReactNode;
  showBottomNav?: boolean;
  navVariant?: BottomNavVariant;
}

/** Центрований мобільний контейнер (max-width 430px) + опціональна нижня навігація */
export function MobileLayout({ children, showBottomNav = false, navVariant = 'light' }: MobileLayoutProps) {
  const isChristmas = useAppSelector(selectIsChristmasTheme);
  const isPundykOpen = useAppSelector(selectIsPundykOpen);

  return (
    <div className={styles.wrapper}>
      <div className={styles.shell}>
        <main className={`${styles.content} ${showBottomNav ? styles.withNav : ''}`}>{children}</main>
        {showBottomNav && <BottomNav variant={navVariant} />}
        {isChristmas && <ChristmasOverlay />}
        {isPundykOpen && <PundykLikesOverlay />}
      </div>
    </div>
  );
}
