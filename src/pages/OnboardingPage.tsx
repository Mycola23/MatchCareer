import { Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { markOnboardingSeen } from '@/store/slices/candidateSlice';
import styles from './OnboardingPage.module.css';

export function OnboardingPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleSkip = () => {
    dispatch(markOnboardingSeen());
    navigate(ROUTES.REELS);
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero} aria-hidden="true" />

      <section className={styles.sheet} aria-labelledby="onboarding-title">
        <span className={styles.handle} aria-hidden="true" />
        <div className={styles.icon}>
          <Compass size={28} aria-hidden="true" />
        </div>
        <h1 id="onboarding-title" className={styles.title}>
          Ще не знаєш, яка професія тобі підходить?
        </h1>
        <p className={styles.subtitle}>Пройди короткий тест, відкрий свої професійні інтереси та отримай персональні рекомендації.</p>
        <div className={styles.actions}>
          <Button fullWidth onClick={() => navigate(ROUTES.QUIZ)}>
            Пройти тест
          </Button>
          <Button fullWidth variant="secondary" onClick={handleSkip}>
            Пропустити
          </Button>
        </div>
        <p className={styles.caption}>Без реєстрації. Лише кілька хвилин.</p>
      </section>
    </div>
  );
}
