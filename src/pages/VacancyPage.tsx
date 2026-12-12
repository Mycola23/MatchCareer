import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { VacancyAccordion } from '@/components/vacancy/VacancyAccordion';
import { VacancyActionsBar } from '@/components/vacancy/VacancyActionsBar';
import { VacancyHero } from '@/components/vacancy/VacancyHero';
import { VacancyMetaGrid } from '@/components/vacancy/VacancyMetaGrid';
import { VacancyTopBar } from '@/components/vacancy/VacancyTopBar';
import { buildApplyPath, ROUTES } from '@/constants/routes';
import { VACANCY_SECTION_TITLES } from '@/constants/vacancy';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useVacancy } from '@/hooks/useVacancy';
import { selectCandidateProfile, selectIsApplied, selectIsLiked } from '@/store/selectors';
import { likeVacancy, unlikeVacancy } from '@/store/slices/candidateSlice';
import type { VacancyItem } from '@/types/matching';
import { calculateVacancyMatch } from '@/utils/matchAlgorithm';
import { getVacancyViewState } from '@/utils/vacancyViewState';
import { NotFoundPage } from './NotFoundPage';
import styles from './VacancyPage.module.css';

export function VacancyPage() {
  const vacancy = useVacancy();

  if (!vacancy) {
    return <NotFoundPage title="Вакансію не знайдено" hint="Такої вакансії немає або її вже видалено." />;
  }

  return <VacancyDetails key={vacancy.id} vacancy={vacancy} />;
}

function VacancyDetails({ vacancy }: { vacancy: VacancyItem }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isLiked = useAppSelector(selectIsLiked(vacancy.id));
  const isApplied = useAppSelector(selectIsApplied(vacancy.id));
  const profile = useAppSelector(selectCandidateProfile);
  const { matchScore, matchTier } = useMemo(() => calculateVacancyMatch(profile, vacancy), [profile, vacancy]);
  const viewState = getVacancyViewState(vacancy.status, isApplied);

  // Перехід зі списку не повинен відкривати сторінку посередині
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleToggleLike = () => dispatch(isLiked ? unlikeVacancy(vacancy.id) : likeVacancy(vacancy.id));

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate(ROUTES.REELS);
  };

  return (
    <div className={styles.page}>
      <VacancyTopBar isLiked={isLiked} onBack={handleBack} onToggleLike={handleToggleLike} />

      <div className={styles.content}>
        <VacancyHero
          companyName={vacancy.companyName}
          logoUrl={vacancy.companyLogoLink}
          title={vacancy.title}
          viewState={viewState}
          matchScore={matchScore}
          matchTier={matchTier}
          tags={vacancy.tags}
        />
        <VacancyMetaGrid vacancy={vacancy} />
        <VacancyAccordion title={VACANCY_SECTION_TITLES.about} defaultOpen>
          <p className={styles.about}>{vacancy.aboutCompany}</p>
        </VacancyAccordion>
        <VacancyAccordion title={VACANCY_SECTION_TITLES.duties} defaultOpen>
          <ul className={styles.duties}>
            {vacancy.duties.map((duty) => (
              <li key={duty}>{duty}</li>
            ))}
          </ul>
        </VacancyAccordion>
      </div>

      <VacancyActionsBar
        viewState={viewState}
        onApply={() => navigate(buildApplyPath(vacancy.id))}
        onBackToReels={() => navigate(ROUTES.REELS)}
      />
    </div>
  );
}
