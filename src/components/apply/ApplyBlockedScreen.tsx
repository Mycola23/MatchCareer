import type { ReactNode } from 'react';
import styles from './ApplyBlockedScreen.module.css';

interface ApplyBlockedScreenProps {
  message: string;
  /** Кнопки дій */
  children: ReactNode;
}

/** Замість форми: вакансія закрита або відгук уже надіслано */
export function ApplyBlockedScreen({ message, children }: ApplyBlockedScreenProps) {
  return (
    <div className={styles.screen}>
      <h1 className={styles.message}>{message}</h1>
      <div className={styles.actions}>{children}</div>
    </div>
  );
}
