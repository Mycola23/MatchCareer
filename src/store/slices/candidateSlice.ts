import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { PUNDYK_LIKES_THRESHOLD } from '@/constants/pundyk';
import { QUIZ_QUESTION_COUNT } from '@/mocks/quizQuestions';
import type { ApplicationRecord } from '@/types/application';
import type { CandidateState } from '@/types/candidate';
import type { InterestScores } from '@/types/quiz';

export const initialCandidateState: CandidateState = {
  hasSeenOnboarding: false,
  hasSeenReelsHint: false,
  quizStep: 0,
  quizAnswers: {},
  careerDna: null,
  likedIds: [],
  dismissedIds: [],
  applications: [],
  isChristmasTheme: true,
  consecutiveSkips: 0,
  hasShownPundykPrompt: false,
  isPundykOpen: false,
};

const candidateSlice = createSlice({
  name: 'candidate',
  initialState: initialCandidateState,
  reducers: {
    markOnboardingSeen(state) {
      state.hasSeenOnboarding = true;
    },

    // --- Тест ---
    saveQuizAnswer(state, action: PayloadAction<{ questionId: string; optionId: string }>) {
      state.quizAnswers[action.payload.questionId] = action.payload.optionId;
    },
    goToNextQuestion(state) {
      state.quizStep = Math.min(state.quizStep + 1, Math.max(QUIZ_QUESTION_COUNT - 1, 0));
    },
    goToPrevQuestion(state) {
      state.quizStep = Math.max(state.quizStep - 1, 0);
    },
    completeTest(state, action: PayloadAction<InterestScores>) {
      state.careerDna = action.payload;
      state.hasSeenOnboarding = true;
      state.quizStep = 0;
    },
    /** «Пройти тест ще раз»: очищає відповіді та результат, зберігає лайки й відгуки */
    resetTest(state) {
      state.quizStep = 0;
      state.quizAnswers = {};
      state.careerDna = null;
    },

    // --- Тема ---
    toggleChristmasTheme(state) {
      state.isChristmasTheme = !state.isChristmasTheme;
    },

    // --- Reels / Обране ---
    markReelsHintSeen(state) {
      state.hasSeenReelsHint = true;
    },
    likeVacancy(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (!state.likedIds.includes(id)) state.likedIds.push(id);
      state.dismissedIds = state.dismissedIds.filter((item) => item !== id);
      state.consecutiveSkips = 0;
      if (state.likedIds.length === PUNDYK_LIKES_THRESHOLD && !state.hasShownPundykPrompt) {
        state.isPundykOpen = true;
        state.hasShownPundykPrompt = true;
      }
    },
    unlikeVacancy(state, action: PayloadAction<string>) {
      state.likedIds = state.likedIds.filter((item) => item !== action.payload);
    },
    dismissVacancy(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (!state.dismissedIds.includes(id)) state.dismissedIds.push(id);
      state.consecutiveSkips += 1;
    },
    /** «Переглянути пропущені знову» */
    resetDismissed(state) {
      state.dismissedIds = [];
      state.consecutiveSkips = 0;
    },
    /** Санту показано */
    resetConsecutiveSkips(state) {
      state.consecutiveSkips = 0;
    },

    closePundykOverlay(state) {
      state.isPundykOpen = false;
    },

    // --- Відгуки ---
    submitApplication(state, action: PayloadAction<ApplicationRecord>) {
      // Один відгук на вакансію: повторний (напр. подвійний клік) ігнорується
      const { vacancyId } = action.payload;
      if (state.applications.some((application) => application.vacancyId === vacancyId)) return;
      state.applications.unshift(action.payload);
    },

    /** «Очистити мої локальні дані» (B23) */
    resetAll() {
      return initialCandidateState;
    },
  },
});

export const {
  markOnboardingSeen,
  saveQuizAnswer,
  goToNextQuestion,
  goToPrevQuestion,
  completeTest,
  resetTest,
  markReelsHintSeen,
  likeVacancy,
  unlikeVacancy,
  dismissVacancy,
  resetDismissed,
  resetConsecutiveSkips,
  toggleChristmasTheme,
  closePundykOverlay,
  submitApplication,
  resetAll,
} = candidateSlice.actions;

export default candidateSlice.reducer;
