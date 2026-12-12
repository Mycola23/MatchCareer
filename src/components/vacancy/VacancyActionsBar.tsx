import { Button } from '@/components/ui/Button';
import { VACANCY_ACTION_LABELS } from '@/constants/vacancy';
import type { VacancyViewState } from '@/types/vacancy';
import styles from './VacancyActionsBar.module.css';

interface VacancyActionsBarProps {
  viewState: VacancyViewState;
  onApply: () => void;
  onBackToReels: () => void;
}

export function VacancyActionsBar({ viewState, onApply, onBackToReels }: VacancyActionsBarProps) {
  return (
    <div className={styles.bar}>
      {viewState === 'open' && (
        <Button fullWidth onClick={onApply}>
          {VACANCY_ACTION_LABELS.apply}
        </Button>
      )}
      {viewState !== 'open' && (
        <Button fullWidth disabled>
          {VACANCY_ACTION_LABELS[viewState]}
        </Button>
      )}
      <Button fullWidth variant={viewState === 'closed' ? 'primary' : 'secondary'} onClick={onBackToReels}>
        {viewState === 'closed' ? VACANCY_ACTION_LABELS.otherVacancies : VACANCY_ACTION_LABELS.backToReels}
      </Button>
    </div>
  );
}
