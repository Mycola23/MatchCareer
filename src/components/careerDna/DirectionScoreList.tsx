import { ProgressBar } from '@/components/ui/ProgressBar';
import { QUIZ_PARAMETERS_BY_ID } from '@/mocks/quizQuestions';
import type { RankedParameter } from '@/types/quiz';
import styles from './DirectionScoreList.module.css';

interface DirectionScoreListProps {
  heading: string;
  ranked: readonly RankedParameter[];
}

/** Усі 6 напрямів у порядку спадання rawScore; відсоток — округлений лише для відображення */
export function DirectionScoreList({ heading, ranked }: DirectionScoreListProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{heading}</h2>
      <ul className={styles.list}>
        {ranked.map(({ parameter, rawScore, displayPercent }) => {
          const label = QUIZ_PARAMETERS_BY_ID[parameter].label;
          return (
            <li key={parameter} className={styles.item}>
              <div className={styles.row}>
                <span>{label}</span>
                <span className={styles.percent}>{displayPercent}%</span>
              </div>
              <ProgressBar value={rawScore} max={100} label={label} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
