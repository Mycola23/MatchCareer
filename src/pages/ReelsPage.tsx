import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReelCard } from '@/components/reels/ReelCard';
import { ReelsEmptyState } from '@/components/reels/ReelsEmptyState';
import { ReelsFilterSheet } from '@/components/reels/ReelsFilterSheet';
import { ReelsHintModal } from '@/components/reels/ReelsHintModal';
import { SantaDreamOverlay } from '@/components/reels/SantaDreamOverlay';
import { Button } from '@/components/ui/Button';
import { DEFAULT_REELS_FILTERS, SANTA_SKIP_THRESHOLD } from '@/constants/reels';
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
  selectConsecutiveSkips,
  selectDismissedIds,
  selectHasSeenReelsHint,
  selectIsChristmasTheme,
  selectLikedIds,
} from '@/store/selectors';
import { markReelsHintSeen, resetConsecutiveSkips, resetDismissed } from '@/store/slices/candidateSlice';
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
  const isChristmas = useAppSelector(selectIsChristmasTheme);
  const consecutiveSkips = useAppSelector(selectConsecutiveSkips);
  const [filters, setFilters] = useState(DEFAULT_REELS_FILTERS);
  const [isFilterOpen, setFilterOpen] = useState(false);

  // Вподобані вже лежать в «Обраному», тому вдруге в стрічці не показуються
  const unseen = useMemo(() => feed.filter(({ vacancy }) => !likedIds.includes(vacancy.id)), [feed, likedIds]);
  const visible = useMemo(() => applyReelsFilters(unseen, filters), [unseen, filters]);
  const [current, next] = visible;

  const isHintOpen = !hasSeenReelsHint && unseen.length > 0;
  const isSantaOpen = isChristmas && consecutiveSkips > SANTA_SKIP_THRESHOLD;
  const isOverlayOpen = isHintOpen || isFilterOpen || isSantaOpen;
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
  // Стабільне посилання, щоб таймер Санти не перезапускався при рендерах
  const closeSanta = useCallback(() => dispatch(resetConsecutiveSkips()), [dispatch]);
  const applyFilters = (nextFilters: ReelsFilters) => {
    setFilters(nextFilters);
    closeFilters();
  };

  const activeSwipe = exitDirection ?? swipe.direction;
  const stageSwipeClass = activeSwipe === 'left' ? styles.stageLike : activeSwipe === 'right' ? styles.stageSkip : '';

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
      <ReelsEmptyState title="Ти переглянув(-ла) усі професії у стрічці" hint="Збережені професії чекають на тебе в Обраному.">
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
      <div className={`${styles.stage} ${stageSwipeClass}`} inert={isOverlayOpen}>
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
            onOpenFilters={() => setFilterOpen(true)}
          />
        ) : (
          renderEmptyState()
        )}
      </div>

      {isHintOpen && <ReelsHintModal onClose={() => dispatch(markReelsHintSeen())} />}
      {isSantaOpen && <SantaDreamOverlay onClose={closeSanta} />}
      {isFilterOpen && <ReelsFilterSheet filters={filters} cities={CITIES} onApply={applyFilters} onClose={closeFilters} />}
    </div>
  );
}
