import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { QUIZ_QUESTIONS, QUIZ_QUESTION_COUNT } from '@/mocks/quizQuestions';
import { selectQuizAnswers, selectQuizStep } from '@/store/selectors';
import {
  completeTest,
  goToNextQuestion,
  goToPrevQuestion,
  saveQuizAnswer,
} from '@/store/slices/candidateSlice';
import { calculateCareerDna, findSelectedOption } from '@/utils/careerDna';
import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';

/** Логіка екрана тесту: поточне питання, вибір, назад/далі, фіналізація Career DNA */
export function useQuiz() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const step = useAppSelector(selectQuizStep);
  const answers = useAppSelector(selectQuizAnswers);

  const currentStep = Math.min(step, QUIZ_QUESTION_COUNT - 1);
  const question = QUIZ_QUESTIONS[currentStep];
  const selectedOptionId = findSelectedOption(question, answers[question.id])?.id;
  const isLast = currentStep === QUIZ_QUESTION_COUNT - 1;

  const selectOption = (optionId: string) => dispatch(saveQuizAnswer({ questionId: question.id, optionId }));

  const goBack = () => {
    if (currentStep === 0) {
      navigate(ROUTES.ONBOARDING);
      return;
    }
    dispatch(goToPrevQuestion());
  };

  const goNext = () => {
    if (selectedOptionId === undefined) return;
    if (!isLast) {
      dispatch(goToNextQuestion());
      return;
    }
    const scores = calculateCareerDna(QUIZ_QUESTIONS, answers);
    if (scores === null) return;
    dispatch(completeTest(scores));
    navigate(ROUTES.CAREER_DNA);
  };

  return {
    question,
    stepNumber: currentStep + 1,
    total: QUIZ_QUESTION_COUNT,
    selectedOptionId,
    isLast,
    canGoNext: selectedOptionId !== undefined,
    selectOption,
    goBack,
    goNext,
  };
}
