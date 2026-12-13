import type { ApplicationRecord } from './application';
import type { InterestScores, QuizAnswers } from './quiz';

export interface CandidateState {
  hasSeenOnboarding: boolean;
  /** Підказку жестів B08 уже показано та закрито */
  hasSeenReelsHint: boolean;
  quizStep: number; // індекс поточного питання (0-based)
  quizAnswers: QuizAnswers;
  /** Сирі бали Career DNA; `null` — тест не пройдено */
  careerDna: InterestScores | null;
  likedIds: string[];
  dismissedIds: string[];
  applications: ApplicationRecord[];
  isChristmasTheme: boolean;
  /** Пропуски підряд у Reels; лайк або повернення пропущених обнуляє */
  consecutiveSkips: number;
  /** Пундика вже показано — удруге не зʼявляється */
  hasShownPundykPrompt: boolean;
  /** Тимчасовий стан оверлея: після перезавантаження завжди false */
  isPundykOpen: boolean;
}
