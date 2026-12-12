import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { FavoriteCard } from '@/components/favorites/FavoriteCard';
import { ScreenLayout } from '@/components/layout/ScreenLayout';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { FAVORITES_COPY } from '@/constants/account';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useFavoriteVacancies } from '@/hooks/useFavoriteVacancies';
import { selectApplications, selectCandidateProfile } from '@/store/selectors';
import { unlikeVacancy } from '@/store/slices/candidateSlice';
import { calculateVacancyMatch } from '@/utils/matchAlgorithm';
import { getVacancyViewState } from '@/utils/vacancyViewState';
import styles from './FavoritesPage.module.css';

export function FavoritesPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const favorites = useFavoriteVacancies();
  const applications = useAppSelector(selectApplications);
  const profile = useAppSelector(selectCandidateProfile);

  const isApplied = (id: string) => applications.some((application) => application.vacancyId === id);

  return (
    <ScreenLayout title={FAVORITES_COPY.title} subtitle={`${FAVORITES_COPY.count}: ${favorites.length}`}>
      {favorites.length === 0 ? (
        <EmptyState icon={Heart} title={FAVORITES_COPY.emptyTitle} hint={FAVORITES_COPY.emptyHint}>
          <Button fullWidth onClick={() => navigate(ROUTES.REELS)}>
            {FAVORITES_COPY.emptyAction}
          </Button>
        </EmptyState>
      ) : (
        <ul className={styles.list}>
          {favorites.map((vacancy) => (
            <li key={vacancy.id}>
              <FavoriteCard
                item={calculateVacancyMatch(profile, vacancy)}
                viewState={getVacancyViewState(vacancy.status, isApplied(vacancy.id))}
                onRemove={() => dispatch(unlikeVacancy(vacancy.id))}
              />
            </li>
          ))}
        </ul>
      )}
    </ScreenLayout>
  );
}
