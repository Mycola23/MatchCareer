import { useEffect } from 'react';
import { selectIsChristmasTheme } from '@/store/selectors';
import { useAppSelector } from './useAppSelector';

/** Синхронізує data-theme на <html> зі станом теми */
export function useChristmasTheme() {
  const isChristmas = useAppSelector(selectIsChristmasTheme);

  useEffect(() => {
    if (!isChristmas) return;
    const root = document.documentElement;
    root.dataset.theme = 'christmas';
    return () => {
      delete root.dataset.theme;
    };
  }, [isChristmas]);
}
