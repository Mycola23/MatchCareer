import { STORAGE_KEYS, STORAGE_VERSION } from '@/constants/storageKeys';
import { QUIZ_QUESTION_COUNT } from '@/mocks/quizQuestions';
import type { CandidateState } from '@/types/candidate';
import { readStorage, writeStorage } from '@/utils/storage';
import { initialCandidateState } from './slices/candidateSlice';

interface PersistedCandidate {
  version: number;
  state: Partial<CandidateState>;
}

/** Завантажує стан кандидата; невідома версія або пошкоджені дані → початковий стан */
export function loadCandidateState(): CandidateState {
  const saved = readStorage<PersistedCandidate>(STORAGE_KEYS.CANDIDATE);
  if (!saved || saved.version !== STORAGE_VERSION || typeof saved.state !== 'object' || saved.state === null) {
    return initialCandidateState;
  }

  const merged = { ...initialCandidateState, ...saved.state };
  // Крок тесту не може виходити за межі поточної кількості питань
  merged.quizStep = Math.min(Math.max(merged.quizStep, 0), Math.max(QUIZ_QUESTION_COUNT - 1, 0));
  merged.isPundykOpen = false;
  return merged;
}

export function saveCandidateState(state: CandidateState): void {
  const payload: PersistedCandidate = { version: STORAGE_VERSION, state };
  writeStorage(STORAGE_KEYS.CANDIDATE, payload);
}
