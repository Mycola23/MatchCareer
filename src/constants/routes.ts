export const ROUTES = {
  ONBOARDING: '/',
  QUIZ: '/quiz',
  CAREER_DNA: '/career-dna',
  REELS: '/reels',
  VACANCY_DETAIL: '/vacancy/:id',
  VACANCY_APPLY: '/vacancy/:id/apply',
  FAVORITES: '/favorites',
  APPLICATIONS: '/applications',
  PROFILE: '/profile',
} as const;

export const buildVacancyPath = (id: string) => `/vacancy/${id}`;
export const buildApplyPath = (id: string) => `/vacancy/${id}/apply`;
