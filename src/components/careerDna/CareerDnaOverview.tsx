import { CAREER_DIRECTIONS } from '@/constants/careerDirections';
import { CAREER_DNA_COPY } from '@/constants/careerDna';
import { QUIZ_UI } from '@/mocks/quizQuestions';
import type { CareerDnaResult } from '@/types/quiz';
import { CareerDnaSummaryCard } from './CareerDnaSummaryCard';
import { DirectionScoreList } from './DirectionScoreList';
import styles from './CareerDnaOverview.module.css';

interface CareerDnaOverviewProps {
  result: CareerDnaResult;
}

/** Результат тесту: головна картка, 6 напрямів і дисклеймер (B05 та B23) */
export function CareerDnaOverview({ result }: CareerDnaOverviewProps) {
  const lead = CAREER_DIRECTIONS[result.ranked[0].parameter];

  return (
    <>
      {result.hasEqualScores ? (
        <CareerDnaSummaryCard variant="neutral" title={CAREER_DNA_COPY.equalTitle} text={CAREER_DNA_COPY.equalText} />
      ) : (
        <CareerDnaSummaryCard variant="lead" label={CAREER_DNA_COPY.leadLabel} title={lead.label} text={lead.description} />
      )}

      <DirectionScoreList heading={CAREER_DNA_COPY.allDirections} ranked={result.ranked} />

      <p className={styles.disclaimer}>{QUIZ_UI.result_disclaimer}</p>
    </>
  );
}
