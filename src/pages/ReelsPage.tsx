import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReelCard } from '@/components/reels/ReelCard';
import { ReelsEmptyState } from '@/components/reels/ReelsEmptyState';
import { ReelsFilterSheet } from '@/components/reels/ReelsFilterSheet';
import { ReelsHintModal } from '@/components/reels/ReelsHintModal';
import { Button } from '@/components/ui/Button';
import { DEFAULT_REELS_FILTERS } from '@/constants/reels';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useCardExit } from '@/hooks/useCardExit';
import { useMatchFeed } from '@/hooks/useMatchFeed';
import { useReelsKeyboard } from '@/hooks/useReelsKeyboard';
import { useSwipeGesture } from '@/hooks/useSwipeGesture';
import { MOCK_VACANCIES } from '@/mocks/vacancies';
import {
  selectCompletedTest,
  selectDismissedIds,
  selectHasSeenReelsHint,
  selectLikedIds,
} from '@/store/selectors';
import { markReelsHintSeen, resetDismissed } from '@/store/slices/candidateSlice';
import type { ReelsFilters, SwipeDirection } from '@/types/reels';
import { applyReelsFilters, getAvailableCities, hasActiveFilters } from '@/utils/reelsFilters';
import styles from './ReelsPage.module.css';

const CITIES = getAvailableCities(MOCK_VACANCIES);

export function ReelsPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const feed = useMatchFeed();
  const likedIds = useAppSelector(selectLikedIds);
  const dismissedIds = useAppSelector(selectDismissedIds);
  const hasCompletedTest = useAppSelector(selectCompletedTest);
  const hasSeenReelsHint = useAppSelector(selectHasSeenReelsHint);
  const [filters, setFilters] = useState(DEFAULT_REELS_FILTERS);
  const [isFilterOpen, setFilterOpen] = useState(false);

  // Вподобані вже лежать в «Обраному», тому вдруге в стрічці не показуються
  const unseen = useMemo(() => feed.filter(({ vacancy }) => !likedIds.includes(vacancy.id)), [feed, likedIds]);
  const visible = useMemo(() => applyReelsFilters(unseen, filters), [unseen, filters]);
  const [current, next] = visible;

  const isHintOpen = !hasSeenReelsHint && unseen.length > 0;
  const isOverlayOpen = isHintOpen || isFilterOpen;
  const { exitDirection, startExit } = useCardExit();

  const act = (direction: SwipeDirection) => {
    if (current) startExit(current.vacancy.id, direction);
  };
  const like = () => act('left');
  const dismiss = () => act('right');

  const swipe = useSwipeGesture({
    onSwipeLeft: like,
    onSwipeRight: dismiss,
    disabled: isOverlayOpen || exitDirection !== null,
  });
  useReelsKeyboard({ enabled: !isOverlayOpen, onLike: like, onDismiss: dismiss });

  const closeFilters = useCallback(() => setFilterOpen(false), []);
  const applyFilters = (nextFilters: ReelsFilters) => {
    setFilters(nextFilters);
    closeFilters();
  };

  const renderEmptyState = () => {
    if (unseen.length > 0) {
      return (
        <ReelsEmptyState title="Нічого не знайдено" hint="За обраними фільтрами зараз немає професій.">
          <Button variant="lime" fullWidth onClick={() => setFilters(DEFAULT_REELS_FILTERS)}>
            Скинути фільтри
          </Button>
        </ReelsEmptyState>
      );
    }

    return (
      <ReelsEmptyState
        title="Ти переглянув(-ла) усі професії у стрічці"
        hint="Збережені професії чекають на тебе в Обраному."
      >
        {dismissedIds.length > 0 && (
          <Button variant="lime" fullWidth onClick={() => dispatch(resetDismissed())}>
            Переглянути пропущені знову
          </Button>
        )}
        <Button variant="secondary" fullWidth onClick={() => navigate(ROUTES.FAVORITES)}>
          Перейти в Обране
        </Button>
      </ReelsEmptyState>
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.stage} inert={isOverlayOpen}>
        {next && (
          <div className={styles.underlay} aria-hidden="true">
            <span>{next.vacancy.companyName}</span>
            <strong>{next.vacancy.title}</strong>
          </div>
        )}
        {current ? (
          <ReelCard
            key={current.vacancy.id}
            item={current}
            hasCompletedTest={hasCompletedTest}
            hasActiveFilters={hasActiveFilters(filters)}
            offsetX={swipe.offsetX}
            rotation={swipe.rotation}
            isDragging={swipe.isDragging}
            stamp={exitDirection ?? swipe.direction}
            exitDirection={exitDirection}
            swipeHandlers={swipe.handlers}
            onLike={like}
            onDismiss={dismiss}
            onOpenFilters={() => setFilterOpen(true)}
          />
        ) : (
          renderEmptyState()
        )}
      </div>

      {isHintOpen && <ReelsHintModal onClose={() => dispatch(markReelsHintSeen())} />}
      {isFilterOpen && (
        <ReelsFilterSheet filters={filters} cities={CITIES} onApply={applyFilters} onClose={closeFilters} />
      )}
    </div>
  );
}
