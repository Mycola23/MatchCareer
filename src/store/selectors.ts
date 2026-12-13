import { createSelector } from '@reduxjs/toolkit';
import { buildCareerDnaResult } from '@/utils/careerDna';
import type { RootState } from './index';

export const selectCandidate = (state: RootState) => state.candidate;
export const selectHasSeenOnboarding = (state: RootState) => state.candidate.hasSeenOnboarding;
export const selectHasSeenReelsHint = (state: RootState) => state.candidate.hasSeenReelsHint;
export const selectQuizStep = (state: RootState) => state.candidate.quizStep;
export const selectQuizAnswers = (state: RootState) => state.candidate.quizAnswers;
/** Сирі бали 0..100 по 6 напрямах або null */
export const selectCareerDna = (state: RootState) => state.candidate.careerDna;
/** Профіль кандидата для матчингу: виводиться зі стану, окремо не зберігається */
export const selectCandidateProfile = selectCareerDna;
export const selectLikedIds = (state: RootState) => state.candidate.likedIds;
export const selectDismissedIds = (state: RootState) => state.candidate.dismissedIds;
export const selectApplications = (state: RootState) => state.candidate.applications;
export const selectIsChristmasTheme = (state: RootState) => state.candidate.isChristmasTheme;
export const selectConsecutiveSkips = (state: RootState) => state.candidate.consecutiveSkips;
export const selectIsPundykOpen = (state: RootState) => state.candidate.isPundykOpen;

/** Тест пройдено ⇔ є результат (окремого прапорця немає — без дублювання стану) */
export const selectCompletedTest = (state: RootState) => state.candidate.careerDna !== null;

/** Похідний результат: сортування, displayPercent, hasEqualScores */
export const selectCareerDnaResult = createSelector([selectCareerDna], (scores) =>
  scores === null ? null : buildCareerDnaResult(scores),
);

export const selectIsLiked = (id: string) => (state: RootState) => state.candidate.likedIds.includes(id);

export const selectIsApplied = (id: string) => (state: RootState) =>
  state.candidate.applications.some((application) => application.vacancyId === id);
