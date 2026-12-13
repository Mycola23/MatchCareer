import { Snowflake, Sparkles } from 'lucide-react';
import { useCallback, useEffect, useId, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { PUNDYK_CTA_LABEL, PUNDYK_DURATION_MS, PUNDYK_IMAGE_SRC, PUNDYK_SUBTITLE } from '@/constants/pundyk';
import { ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { selectIsChristmasTheme } from '@/store/selectors';
import { closePundykOverlay } from '@/store/slices/candidateSlice';
import styles from './PundykLikesOverlay.module.css';

/** Маскот після 5 лайків: веде в «Обране», сам зникає через 5 секунд */
export function PundykLikesOverlay() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isChristmas = useAppSelector(selectIsChristmasTheme);
  const [hasImageError, setImageError] = useState(false);
  const subtitleId = useId();
  const close = useCallback(() => dispatch(closePundykOverlay()), [dispatch]);

  useEffect(() => {
    const timer = window.setTimeout(close, PUNDYK_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [close]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [close]);

  // Закриває лише клік по самому тлу, а не по вмісту
  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const openFavorites = () => {
    close();
    navigate(ROUTES.FAVORITES);
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby={subtitleId}
      onClick={handleBackdropClick}
    >
      <div className={styles.card}>
        {hasImageError ? (
          <span className={`${styles.mascot} ${styles.fallback}`}>
            <Sparkles size={96} aria-hidden="true" />
          </span>
        ) : (
          <img className={styles.mascot} src={PUNDYK_IMAGE_SRC} alt="" onError={() => setImageError(true)} />
        )}

        <div className={styles.buttonGlowWrap}>
          <span className={styles.ring} aria-hidden="true" />
          <button type="button" className={styles.button} onClick={openFavorites} autoFocus>
            {isChristmas && <Snowflake size={20} aria-hidden="true" />}
            {PUNDYK_CTA_LABEL}
            {isChristmas && <Sparkles size={20} aria-hidden="true" />}
          </button>
        </div>

        <p id={subtitleId} className={styles.subtitle}>
          {PUNDYK_SUBTITLE}
        </p>
      </div>
    </div>
  );
}
