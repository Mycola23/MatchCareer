import { useNavigate } from 'react-router-dom';
import { CareerDnaOverview } from '@/components/careerDna/CareerDnaOverview';
import { ScreenLayout } from '@/components/layout/ScreenLayout';
import { ProfileDataBlock } from '@/components/profile/ProfileDataBlock';
import { ProfileStats } from '@/components/profile/ProfileStats';
import { ThemeToggleCard } from '@/components/profile/ThemeToggleCard';
import { Button } from '@/components/ui/Button';
import { PROFILE_COPY } from '@/constants/account';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useFavoriteVacancies } from '@/hooks/useFavoriteVacancies';
import { selectApplications, selectCareerDnaResult, selectIsChristmasTheme } from '@/store/selectors';
import { resetAll, resetTest, toggleChristmasTheme } from '@/store/slices/candidateSlice';
import styles from './ProfilePage.module.css';

export function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const favorites = useFavoriteVacancies();
  const applications = useAppSelector(selectApplications);
  const result = useAppSelector(selectCareerDnaResult);
  const isChristmas = useAppSelector(selectIsChristmasTheme);

  const handleRetake = () => {
    dispatch(resetTest());
    navigate(ROUTES.QUIZ);
  };

  return (
    <ScreenLayout title={PROFILE_COPY.title}>
      <ProfileStats favoritesCount={favorites.length} applicationsCount={applications.length} />
      <ThemeToggleCard isChristmas={isChristmas} onToggle={() => dispatch(toggleChristmasTheme())} />

      {result === null ? (
        <section className={styles.intro}>
          <h2 className={styles.introTitle}>{PROFILE_COPY.introTitle}</h2>
          <p className={styles.introText}>{PROFILE_COPY.introText}</p>
          <Button fullWidth onClick={() => navigate(ROUTES.QUIZ)}>
            {PROFILE_COPY.startTest}
          </Button>
        </section>
      ) : (
        <>
          <CareerDnaOverview result={result} />
          <Button variant="secondary" fullWidth onClick={handleRetake}>
            {PROFILE_COPY.retake}
          </Button>
        </>
      )}

      <ProfileDataBlock onClear={() => dispatch(resetAll())} />
    </ScreenLayout>
  );
}
