import { Gift } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SANTA_IMAGE_SRC, SANTA_LABEL, SANTA_OVERLAY_DURATION_MS } from '@/constants/reels';
import styles from './SantaDreamOverlay.module.css';

interface SantaDreamOverlayProps {
  onClose: () => void;
}

export function SantaDreamOverlay({ onClose }: SantaDreamOverlayProps) {
  const [hasImageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(onClose, SANTA_OVERLAY_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={SANTA_LABEL}>
      <button type="button" className={styles.content} onClick={onClose} autoFocus>
        {hasImageError ? (
          <span className={styles.fallback}>
            <Gift size={120} aria-hidden="true" />
          </span>
        ) : (
          <>
            <img className={styles.image} src={SANTA_IMAGE_SRC} alt="" onError={() => setImageError(true)} />
            <span className={styles.vignette} aria-hidden="true" />
          </>
        )}
        <span className={styles.label}>{SANTA_LABEL}</span>
      </button>
    </div>
  );
}
