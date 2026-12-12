import { useNavigate } from 'react-router-dom';
import { CareerDnaSummaryCard } from '@/components/careerDna/CareerDnaSummaryCard';
import { DirectionScoreList } from '@/components/careerDna/DirectionScoreList';
import { Button } from '@/components/ui/Button';
import { CAREER_DIRECTIONS } from '@/constants/careerDirections';
import { CAREER_DNA_COPY } from '@/constants/careerDna';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { QUIZ_UI } from '@/mocks/quizQuestions';
import { selectCareerDnaResult } from '@/store/selectors';
import { resetTest } from '@/store/slices/candidateSlice';
import styles from './CareerDnaPage.module.css';

export function CareerDnaPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const result = useAppSelector(selectCareerDnaResult);

  // Тест не пройдено (careerDna === null) → fallback
  if (result === null) {
    return (
      <div className={styles.page}>
        <CareerDnaSummaryCard variant="neutral" title={CAREER_DNA_COPY.emptyTitle} text={CAREER_DNA_COPY.emptyText} />
        <div className={styles.actions}>
          <Button fullWidth onClick={() => navigate(ROUTES.QUIZ)}>
            {CAREER_DNA_COPY.startTest}
          </Button>
        </div>
      </div>
    );
  }

  const lead = CAREER_DIRECTIONS[result.ranked[0].parameter];

  const handleRetake = () => {
    dispatch(resetTest());
    navigate(ROUTES.QUIZ);
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{CAREER_DNA_COPY.title}</h1>

      {result.hasEqualScores ? (
        <CareerDnaSummaryCard variant="neutral" title={CAREER_DNA_COPY.equalTitle} text={CAREER_DNA_COPY.equalText} />
      ) : (
        <CareerDnaSummaryCard variant="lead" label={CAREER_DNA_COPY.leadLabel} title={lead.label} text={lead.description} />
      )}

      <DirectionScoreList heading={CAREER_DNA_COPY.allDirections} ranked={result.ranked} />

      <p className={styles.disclaimer}>{QUIZ_UI.result_disclaimer}</p>

      <div className={styles.actions}>
        <Button fullWidth onClick={() => navigate(ROUTES.REELS)}>
          {CAREER_DNA_COPY.openRecommendations}
        </Button>
        <Button fullWidth variant="secondary" onClick={handleRetake}>
          {CAREER_DNA_COPY.retake}
        </Button>
      </div>
    </div>
  );
}
