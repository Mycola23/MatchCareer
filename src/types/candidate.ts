import type { ApplicationRecord } from './application';
import type { CareerDnaScore, QuizAnswers } from './quiz';

export interface CandidateState {
  hasSeenOnboarding: boolean;
  completedTest: boolean;
  quizStep: number; // індекс поточного питання (0-based)
  quizAnswers: QuizAnswers;
  careerDna: CareerDnaScore[];
  likedIds: string[];
  dismissedIds: string[];
  applications: ApplicationRecord[];
}
