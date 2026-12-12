import { QuizHeader } from '@/components/quiz/QuizHeader';
import { ScaleAnswer } from '@/components/quiz/ScaleAnswer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { QUIZ_COPY } from '@/constants/quiz';
import { useQuiz } from '@/hooks/useQuiz';
import { QUIZ_UI } from '@/mocks/quizQuestions';
import styles from './QuizPage.module.css';

export function QuizPage() {
  const quiz = useQuiz();

  return (
    <div className={styles.page}>
      <QuizHeader step={quiz.stepNumber} total={quiz.total} onBack={quiz.goBack} />

      <div className={styles.body}>
        <div className={styles.badge}>
          <Badge variant="primary">{QUIZ_COPY.categoryBadge}</Badge>
        </div>
        <h1 className={styles.question}>{quiz.question.text}</h1>
        <p className={styles.instructions}>{QUIZ_UI.instructions}</p>

        <div className={styles.answers}>
          <ScaleAnswer
            // key скидає внутрішній стан фокусу між питаннями
            key={quiz.question.id}
            options={quiz.question.options}
            selectedOptionId={quiz.selectedOptionId}
            onSelect={quiz.selectOption}
          />
        </div>
      </div>

      <Button fullWidth disabled={!quiz.canGoNext} onClick={quiz.goNext}>
        {quiz.isLast ? QUIZ_COPY.finish : QUIZ_COPY.next}
      </Button>
    </div>
  );
}
