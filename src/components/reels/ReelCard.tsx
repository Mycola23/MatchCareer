import { ChevronUp, Pause, Play, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { useRef, useState, type PointerEvent, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { CompanyAvatar } from '@/components/ui/CompanyAvatar';
import { buildVacancyPath } from '@/constants/routes';
import type { RankedVacancy } from '@/types/matching';
import type { SwipeDirection } from '@/types/reels';
import { MatchBadge } from './MatchBadge';
import styles from './ReelCard.module.css';

interface ReelCardProps {
  item: RankedVacancy;
  hasCompletedTest: boolean;
  hasActiveFilters: boolean;
  offsetX: number;
  rotation: number;
  isDragging: boolean;
  /** Напрямок для штампа під час перетягування або вильоту */
  stamp: SwipeDirection | null;
  /** Не `null` — картка вилітає за екран */
  exitDirection: SwipeDirection | null;
  swipeHandlers: {
    onPointerDown: (event: PointerEvent<HTMLElement>) => void;
    onPointerMove: (event: PointerEvent<HTMLElement>) => void;
    onPointerUp: (event: PointerEvent<HTMLElement>) => void;
    onPointerCancel: () => void;
  };
  onOpenFilters: () => void;
}

export function ReelCard({
  item: { vacancy, matchScore, matchTier },
  hasCompletedTest,
  hasActiveFilters,
  offsetX,
  rotation,
  isDragging,
  stamp,
  exitDirection,
  swipeHandlers,
  onOpenFilters,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setPaused] = useState(false);
  const [isMuted, setMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const [hasVideoError, setVideoError] = useState(false);
  const videoUrl = vacancy.reelLink || vacancy.videoUrl;
  // Без файла або з помилкою завантаження лишається демо-градієнт
  const hasVideo = videoUrl !== '' && !hasVideoError;
  const salary = vacancy.salaryCardLabel || vacancy.salaryRange;

  const togglePause = () => {
    const video = videoRef.current;
    // Для відео стан кнопки оновлюють події play/pause
    if (!video) setPaused(!isPaused);
    // play() відхиляється, якщо браузер блокує відтворення
    else if (video.paused) video.play().catch(() => setPaused(true));
    else video.pause();
  };

  const updateProgress = (event: SyntheticEvent<HTMLVideoElement>) => {
    const { currentTime, duration } = event.currentTarget;
    if (duration > 0) setVideoProgress(currentTime / duration);
  };

  const exitClass = exitDirection === null ? '' : exitDirection === 'left' ? styles.exitLeft : styles.exitRight;
  const dragStyle = exitDirection === null ? { transform: `translateX(${offsetX}px) rotate(${rotation}deg)` } : undefined;

  const swipeIntent: SwipeDirection | null = exitDirection ?? (offsetX < -12 ? 'left' : offsetX > 12 ? 'right' : null);
  const swipeStrength = exitDirection !== null ? 1 : Math.min(1, Math.max(0, (Math.abs(offsetX) - 12) / 72));
  const swipeGlowClass = swipeIntent === 'left' ? styles.swipeLike : swipeIntent === 'right' ? styles.swipeSkip : '';

  return (
    <article className={`${styles.card} ${isDragging ? styles.dragging : ''} ${exitClass}`} style={dragStyle} {...swipeHandlers}>
      {hasVideo ? (
        <video
          ref={videoRef}
          className={styles.video}
          src={videoUrl}
          poster={vacancy.posterUrl || undefined}
          preload="metadata"
          autoPlay
          loop
          playsInline
          muted={isMuted}
          onTimeUpdate={updateProgress}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onError={() => setVideoError(true)}
        />
      ) : (
        <div className={styles.demoBackground} aria-hidden="true" />
      )}
      <div className={styles.scrim} aria-hidden="true" />
      <div className={`${styles.swipeGlow} ${swipeGlowClass}`} style={{ opacity: swipeStrength }} aria-hidden="true" />
      <header className={styles.top}>
        <div className={styles.progress} aria-hidden="true">
          <span
            className={`${styles.progressFill} ${hasVideo ? '' : styles.demoProgress} ${isPaused ? styles.paused : ''}`}
            style={hasVideo ? { transform: `scaleX(${videoProgress})` } : undefined}
          />
        </div>

        <div className={styles.toolbar}>
          {!hasVideo && <span className={styles.demoLabel}>ДЕМО-ВІДЕО · 9:16</span>}
          <div className={styles.controls}>
            <button type="button" className={styles.control} onClick={togglePause} aria-label={isPaused ? 'Відтворити' : 'Пауза'}>
              {isPaused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={() => setMuted(!isMuted)}
              aria-label={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
            >
              {isMuted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className={`${styles.control} ${hasActiveFilters ? styles.controlActive : ''}`}
              onClick={onOpenFilters}
              aria-label={hasActiveFilters ? 'Фільтри (увімкнені)' : 'Фільтри'}
            >
              <SlidersHorizontal size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <span className={`${styles.stamp} ${styles.stampLike} ${stamp === 'left' ? styles.stampVisible : ''}`} aria-hidden="true">
        ❤️ Подобається
      </span>
      <span className={`${styles.stamp} ${styles.stampSkip} ${stamp === 'right' ? styles.stampVisible : ''}`} aria-hidden="true">
        ✕ Пропустити
      </span>

      <div className={styles.bottom}>
        <div className={styles.info}>
          <MatchBadge matchScore={matchScore} matchTier={matchTier} hasCompletedTest={hasCompletedTest} />

          <div className={styles.company}>
            <CompanyAvatar companyName={vacancy.companyName} logoUrl={vacancy.companyLogoLink} />
            <span>{vacancy.companyName}</span>
          </div>

          <h1 className={styles.title}>{vacancy.title}</h1>

          <p className={styles.meta}>
            {vacancy.city && <span>{vacancy.city}</span>}
            {vacancy.city && salary && <span aria-hidden="true">·</span>}
            {salary && <span className={styles.salary}>{salary}</span>}
          </p>

          <ul className={styles.tags}>
            {vacancy.tags.map(tag => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>

          <Link className={styles.more} to={buildVacancyPath(vacancy.id)}>
            <ChevronUp size={18} aria-hidden="true" />
            Більше про професію
          </Link>
        </div>
      </div>
    </article>
  );
}
