export const STORAGE_KEYS = {
  CANDIDATE: 'career-match:candidate',
} as const;

/** Збільшуй при зміні форми CandidateState, щоб відкинути застарілі дані */
export const STORAGE_VERSION = 4;
