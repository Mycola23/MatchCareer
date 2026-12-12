import { ArrowLeft } from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QUIZ_COPY } from '@/constants/quiz';
import styles from './QuizHeader.module.css';

interface QuizHeaderProps {
  step: number;
  total: number;
  onBack: () => void;
}

export function QuizHeader({ step, total, onBack }: QuizHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <button type="button" className={styles.back} onClick={onBack} aria-label={QUIZ_COPY.back}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <span className={styles.counter} aria-live="polite">
          {step} / {total}
        </span>
      </div>
      <ProgressBar value={step} max={total} label="Прогрес тесту" />
    </header>
  );
}
