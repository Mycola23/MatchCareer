import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { REEL_EXIT_MS } from '@/constants/reels';
import { buildVacancyPath } from '@/constants/routes';
import { dismissVacancy, likeVacancy } from '@/store/slices/candidateSlice';
import type { SwipeDirection } from '@/types/reels';
import { useAppDispatch } from './useAppDispatch';

interface CardExit {
  vacancyId: string;
  direction: SwipeDirection;
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Виліт картки, після якого виконується дія: вліво — подобається, вправо — пропустити */
export function useCardExit() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [exit, setExit] = useState<CardExit | null>(null);

  useEffect(() => {
    if (!exit) return;
    const timer = window.setTimeout(
      () => {
        setExit(null);
        if (exit.direction === 'left') {
          dispatch(likeVacancy(exit.vacancyId));
          navigate(buildVacancyPath(exit.vacancyId));
        } else {
          dispatch(dismissVacancy(exit.vacancyId));
        }
      },
      prefersReducedMotion() ? 0 : REEL_EXIT_MS,
    );
    return () => window.clearTimeout(timer);
  }, [exit, dispatch, navigate]);

  /** Поки картка летить, повторні дії ігноруються */
  const startExit = (vacancyId: string, direction: SwipeDirection) =>
    setExit((current) => current ?? { vacancyId, direction });

  return { exitDirection: exit?.direction ?? null, startExit };
}
