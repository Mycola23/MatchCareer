import { QUIZ_COPY } from '@/constants/quiz';
import type { QuizOption } from '@/types/quiz';
import styles from './ScaleAnswer.module.css';

interface ScaleAnswerProps {
  options: readonly QuizOption[];
  selectedOptionId: string | undefined;
  onSelect: (optionId: string) => void;
}

/** Шкала відповідей: плитки з номерами + підпис обраного варіанта (тексти — з JSON) */
export function ScaleAnswer({ options, selectedOptionId, onSelect }: ScaleAnswerProps) {
  const first = options[0];
  const last = options[options.length - 1];
  const selected = options.find((option) => option.id === selectedOptionId);

  return (
    <div className={styles.group}>
      <div className={styles.tiles} role="radiogroup" aria-label="Варіанти відповіді">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={option.id === selectedOptionId}
            aria-label={`${option.id} — ${option.label}`}
            className={`${styles.tile} ${option.id === selectedOptionId ? styles.selected : ''}`}
            onClick={() => onSelect(option.id)}
          >
            {option.id}
          </button>
        ))}
      </div>

      <div className={styles.ends}>
        <span>
          {first.id} — {first.label}
        </span>
        <span>
          {last.id} — {last.label}
        </span>
      </div>

      <p
        className={`${styles.summary} ${selected ? styles.summarySelected : styles.summaryEmpty}`}
        aria-live="polite"
      >
        {selected ? `${selected.id} — ${selected.label}` : QUIZ_COPY.choosePrompt(first.id, last.id)}
      </p>
    </div>
  );
}
