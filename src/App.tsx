import { Outlet, Route, Routes } from 'react-router-dom';
import { MobileLayout } from '@/components/layout/MobileLayout';
import { ROUTES } from '@/constants/routes';
import { useChristmasTheme } from '@/hooks/useChristmasTheme';
import { ApplicationsPage } from '@/pages/ApplicationsPage';
import { ApplyPage } from '@/pages/ApplyPage';
import { CareerDnaPage } from '@/pages/CareerDnaPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { QuizPage } from '@/pages/QuizPage';
import { ReelsPage } from '@/pages/ReelsPage';
import { VacancyPage } from '@/pages/VacancyPage';

export function App() {
  useChristmasTheme();

  return (
    <Routes>
      {/* Екрани без нижньої навігації */}
      <Route
        element={
          <MobileLayout>
            <Outlet />
          </MobileLayout>
        }
      >
        <Route path={ROUTES.ONBOARDING} element={<OnboardingPage />} />
        <Route path={ROUTES.QUIZ} element={<QuizPage />} />
        <Route path={ROUTES.CAREER_DNA} element={<CareerDnaPage />} />
        <Route path={ROUTES.VACANCY_DETAIL} element={<VacancyPage />} />
        <Route path={ROUTES.VACANCY_APPLY} element={<ApplyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Reels: темна нижня навігація */}
      <Route
        element={
          <MobileLayout showBottomNav navVariant="dark">
            <Outlet />
          </MobileLayout>
        }
      >
        <Route path={ROUTES.REELS} element={<ReelsPage />} />
      </Route>

      {/* Екрани зі світлою нижньою навігацією */}
      <Route
        element={
          <MobileLayout showBottomNav>
            <Outlet />
          </MobileLayout>
        }
      >
        <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
        <Route path={ROUTES.APPLICATIONS} element={<ApplicationsPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
