import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { DEFAULT_REELS_FILTERS, NO_EXPERIENCE_TAG } from '@/constants/reels';
import type { ReelsFilters } from '@/types/reels';
import styles from './ReelsFilterSheet.module.css';

interface ReelsFilterSheetProps {
  filters: ReelsFilters;
  cities: readonly string[];
  onApply: (filters: ReelsFilters) => void;
  onClose: () => void;
}

/** B11–B12: bottom-sheet фільтрів. Зміни діють лише після «Застосувати» */
export function ReelsFilterSheet({ filters, cities, onApply, onClose }: ReelsFilterSheetProps) {
  const [draft, setDraft] = useState(filters);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    dialogRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const cityOptions = [{ value: null, label: 'Усі міста' }, ...cities.map((city) => ({ value: city, label: city }))];
  const chipClass = (isSelected: boolean) => `${styles.chip} ${isSelected ? styles.selected : ''}`;

  return (
    <div className={styles.root}>
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reels-filter-title"
        tabIndex={-1}
      >
        <span className={styles.handle} aria-hidden="true" />
        <h2 id="reels-filter-title" className={styles.title}>
          Фільтри
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Місто</legend>
          <div className={styles.chips}>
            {cityOptions.map(({ value, label }) => (
              <button
                key={label}
                type="button"
                className={chipClass(draft.city === value)}
                aria-pressed={draft.city === value}
                onClick={() => setDraft({ ...draft, city: value })}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Досвід</legend>
          <div className={styles.chips}>
            <button
              type="button"
              className={chipClass(draft.noExperienceOnly)}
              aria-pressed={draft.noExperienceOnly}
              onClick={() => setDraft({ ...draft, noExperienceOnly: !draft.noExperienceOnly })}
            >
              {NO_EXPERIENCE_TAG}
            </button>
          </div>
        </fieldset>

        <div className={styles.actions}>
          <Button variant="secondary" fullWidth onClick={() => onApply(DEFAULT_REELS_FILTERS)}>
            Скинути
          </Button>
          <Button fullWidth onClick={() => onApply(draft)}>
            Застосувати
          </Button>
        </div>
      </div>
    </div>
  );
}
