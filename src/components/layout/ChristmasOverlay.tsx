import type { CSSProperties } from 'react';
import { SNOWFLAKES } from '@/constants/theme';
import styles from './ChristmasOverlay.module.css';

/** Декоративний снігопад поверх екранів; не перехоплює кліки */
export function ChristmasOverlay() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      {SNOWFLAKES.map(({ id, left, size, duration, delay, drift }) => (
        <span
          key={id}
          className={styles.flake}
          style={
            {
              left,
              width: size,
              height: size,
              animationDuration: duration,
              animationDelay: delay,
              '--drift': drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
