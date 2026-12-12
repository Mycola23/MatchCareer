import { useNavigate } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { selectCompletedTest } from '@/store/selectors';
import { resetAll, resetTest } from '@/store/slices/candidateSlice';

export function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const completedTest = useAppSelector(selectCompletedTest);

  const handleRetake = () => {
    dispatch(resetTest());
    navigate(ROUTES.QUIZ);
  };

  return (
    <ScreenPlaceholder
      title={completedTest ? 'Мій профіль' : 'Познайомимося із собою'}
      screenIds="B22–B23"
      hint={completedTest ? undefined : 'Пройди тест, щоб отримати персональні рекомендації професій.'}
    >
      <Button fullWidth onClick={completedTest ? handleRetake : () => navigate(ROUTES.QUIZ)}>
        {completedTest ? 'Пройти тест повторно' : 'Пройти кар’єрний тест'}
      </Button>
      <Button fullWidth variant="danger" onClick={() => dispatch(resetAll())}>
        Очистити мої локальні дані
      </Button>
    </ScreenPlaceholder>
  );
}
