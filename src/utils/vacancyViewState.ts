import type { VacancyStatus } from '@/types/matching';
import type { VacancyViewState } from '@/types/vacancy';

/** Будь-який статус, крім `active` (closed, paused), блокує відгук */
export function getVacancyViewState(status: VacancyStatus, isApplied: boolean): VacancyViewState {
  if (status !== 'active') return 'closed';
  return isApplied ? 'applied' : 'open';
}
