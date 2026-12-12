import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PROFILE_COPY } from '@/constants/account';
import styles from './ProfileDataBlock.module.css';

interface ProfileDataBlockProps {
  onClear: () => void;
}

/** Очищення локальних даних із двокроковим підтвердженням */
export function ProfileDataBlock({ onClear }: ProfileDataBlockProps) {
  const [isConfirming, setConfirming] = useState(false);

  const confirm = () => {
    setConfirming(false);
    onClear();
  };

  return (
    <section className={styles.block}>
      <p className={styles.note}>{PROFILE_COPY.dataNote}</p>

      {isConfirming ? (
        // «Скасувати» стоїть останнім і отримує фокус: випадковий повторний тап чи Enter нічого не видалить
        <div className={styles.confirm} role="alertdialog" aria-labelledby="clear-data-question">
          <p id="clear-data-question" className={styles.question}>
            {PROFILE_COPY.confirmQuestion}
          </p>
          <p className={styles.note}>{PROFILE_COPY.confirmDetails}</p>
          <Button variant="danger" fullWidth onClick={confirm}>
            {PROFILE_COPY.confirm}
          </Button>
          <Button variant="secondary" fullWidth autoFocus onClick={() => setConfirming(false)}>
            {PROFILE_COPY.cancel}
          </Button>
        </div>
      ) : (
        <Button variant="danger" fullWidth onClick={() => setConfirming(true)}>
          {PROFILE_COPY.clear}
        </Button>
      )}
    </section>
  );
}
