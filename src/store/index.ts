import { configureStore } from '@reduxjs/toolkit';
import { loadCandidateState, saveCandidateState } from './persistence';
import candidateReducer from './slices/candidateSlice';

export const store = configureStore({
  reducer: {
    candidate: candidateReducer,
  },
  preloadedState: {
    candidate: loadCandidateState(),
  },
});

// Зберігаємо лише тоді, коли змінився slice кандидата
let previous = store.getState().candidate;
store.subscribe(() => {
  const current = store.getState().candidate;
  if (current !== previous) {
    previous = current;
    saveCandidateState(current);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
