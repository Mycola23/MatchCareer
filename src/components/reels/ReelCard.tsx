import { ChevronUp, Heart, Pause, Play, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { useRef, useState, type PointerEvent, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { buildVacancyPath } from '@/constants/routes';
import type { RankedVacancy } from '@/types/matching';
import type { SwipeDirection } from '@/types/reels';
import { getInitials } from '@/utils/formatters';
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
  onLike: () => void;
  onDismiss: () => void;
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
  onLike,
  onDismiss,
  onOpenFilters,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setPaused] = useState(false);
  const [isMuted, setMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(0);
  const hasVideo = vacancy.videoUrl !== '';

  const togglePause = () => {
    const video = videoRef.current;
    if (video) {
      // play() відхиляється, якщо браузер блокує відтворення
      if (isPaused) video.play().catch(() => setPaused(true));
      else video.pause();
    }
    setPaused(!isPaused);
  };

  const updateProgress = (event: SyntheticEvent<HTMLVideoElement>) => {
    const { currentTime, duration } = event.currentTarget;
    if (duration > 0) setVideoProgress(currentTime / duration);
  };

  const exitClass = exitDirection === null ? '' : exitDirection === 'left' ? styles.exitLeft : styles.exitRight;
  const dragStyle =
    exitDirection === null ? { transform: `translateX(${offsetX}px) rotate(${rotation}deg)` } : undefined;

  return (
    <article
      className={`${styles.card} ${isDragging ? styles.dragging : ''} ${exitClass}`}
      style={dragStyle}
      {...swipeHandlers}
    >
      {hasVideo ? (
        <video
          ref={videoRef}
          className={styles.video}
          src={vacancy.videoUrl}
          poster={vacancy.posterUrl || undefined}
          autoPlay
          loop
          playsInline
          muted={isMuted}
          onTimeUpdate={updateProgress}
        />
      ) : (
        <div className={styles.demoBackground} aria-hidden="true" />
      )}
      <div className={styles.scrim} aria-hidden="true" />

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
            <button
              type="button"
              className={styles.control}
              onClick={togglePause}
              aria-label={isPaused ? 'Відтворити' : 'Пауза'}
            >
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

      <span
        className={`${styles.stamp} ${styles.stampLike} ${stamp === 'left' ? styles.stampVisible : ''}`}
        aria-hidden="true"
      >
        ❤️ Подобається
      </span>
      <span
        className={`${styles.stamp} ${styles.stampSkip} ${stamp === 'right' ? styles.stampVisible : ''}`}
        aria-hidden="true"
      >
        ✕ Пропустити
      </span>

      <div className={styles.bottom}>
        <div className={styles.info}>
          <MatchBadge matchScore={matchScore} matchTier={matchTier} hasCompletedTest={hasCompletedTest} />

          <div className={styles.company}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(vacancy.companyName)}
            </span>
            <span>{vacancy.companyName}</span>
          </div>

          <h1 className={styles.title}>{vacancy.title}</h1>

          <p className={styles.meta}>
            {vacancy.city && <span>{vacancy.city}</span>}
            {vacancy.city && vacancy.salaryRange && <span aria-hidden="true">·</span>}
            {vacancy.salaryRange && <span className={styles.salary}>{vacancy.salaryRange}</span>}
          </p>

          <ul className={styles.tags}>
            {vacancy.tags.map((tag) => (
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

        <div className={styles.actions}>
          <button type="button" className={`${styles.action} ${styles.like}`} onClick={onLike} aria-label="Подобається">
            <Heart size={26} fill="currentColor" aria-hidden="true" />
          </button>
          <p className={styles.swipeHint}>← Вліво — подобається · Вправо — пропустити →</p>
          <button
            type="button"
            className={`${styles.action} ${styles.skip}`}
            onClick={onDismiss}
            aria-label="Пропустити"
          >
            <X size={26} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
