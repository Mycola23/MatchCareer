import { Button } from '@/components/ui/Button';
import styles from './ReelsHintModal.module.css';

interface ReelsHintModalProps {
  onClose: () => void;
}

/** B08: пояснення жестів при першому відвідуванні стрічки */
export function ReelsHintModal({ onClose }: ReelsHintModalProps) {
  return (
    <div className={styles.overlay}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="reels-hint-title">
        <h2 id="reels-hint-title" className={styles.title}>
          Як вибирати професії
        </h2>
        <p>← Свайп вліво — подобається: вакансію буде збережено, і ти побачиш її деталі.</p>
        <p>Свайп вправо → — пропустити й перейти до наступного відео.</p>
        <p className={styles.note}>Або натисни ❤️ чи ✕ внизу. Відгук надсилається лише коли ти сам цього захочеш.</p>
        <Button fullWidth autoFocus onClick={onClose}>
          Зрозуміло
        </Button>
      </div>
    </div>
  );
}
