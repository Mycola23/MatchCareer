import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ApplyBlockedScreen } from '@/components/apply/ApplyBlockedScreen';
import { ApplyForm } from '@/components/apply/ApplyForm';
import { ApplySuccessScreen } from '@/components/apply/ApplySuccessScreen';
import { Button } from '@/components/ui/Button';
import { APPLICATION_BLOCKED_COPY, APPLICATION_NAV_LABELS } from '@/constants/application';
import { buildVacancyPath, ROUTES } from '@/constants/routes';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useVacancy } from '@/hooks/useVacancy';
import { selectIsApplied } from '@/store/selectors';
import { submitApplication } from '@/store/slices/candidateSlice';
import type { ApplicationFormValues, ApplicationRecord } from '@/types/application';
import type { VacancyItem } from '@/types/matching';
import { buildApplicationRecord } from '@/utils/applicationForm';
import { getVacancyViewState } from '@/utils/vacancyViewState';
import { NotFoundPage } from './NotFoundPage';
import styles from './ApplyPage.module.css';

export function ApplyPage() {
  const vacancy = useVacancy();

  if (!vacancy) {
    return <NotFoundPage title="Вакансію не знайдено" hint="Не можемо оформити відгук на неіснуючу вакансію." />;
  }

  return <ApplyFlow key={vacancy.id} vacancy={vacancy} />;
}

function ApplyFlow({ vacancy }: { vacancy: VacancyItem }) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isApplied = useAppSelector(selectIsApplied(vacancy.id));
  /** Відгук, надісланий щойно: показуємо B17, а не «вже надіслано» */
  const [submittedRecord, setSubmittedRecord] = useState<ApplicationRecord | null>(null);
  const viewState = getVacancyViewState(vacancy.status, isApplied);

  // Форма та екран успіху відкриваються з початку, а не з позиції попереднього скролу
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [submittedRecord]);

  const vacancyPath = buildVacancyPath(vacancy.id);

  /** Назад по історії, щоб не дублювати сторінку вакансії; за прямим посиланням — заміна */
  const returnToVacancy = () => {
    if (location.key !== 'default') navigate(-1);
    else navigate(vacancyPath, { replace: true });
  };

  const handleSubmit = (values: ApplicationFormValues) => {
    const record = buildApplicationRecord(vacancy, values);
    setSubmittedRecord(record);
    dispatch(submitApplication(record));
  };

  const renderContent = () => {
    if (submittedRecord) {
      return (
        <ApplySuccessScreen
          application={submittedRecord}
          onBackToVacancy={() => navigate(buildVacancyPath(submittedRecord.vacancyId), { replace: true })}
          onOpenApplications={() => navigate(ROUTES.APPLICATIONS, { replace: true })}
        />
      );
    }

    if (viewState === 'closed') {
      return (
        <ApplyBlockedScreen message={APPLICATION_BLOCKED_COPY.closed}>
          <Button fullWidth onClick={returnToVacancy}>
            {APPLICATION_NAV_LABELS.toVacancy}
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate(ROUTES.REELS)}>
            {APPLICATION_NAV_LABELS.otherVacancies}
          </Button>
        </ApplyBlockedScreen>
      );
    }

    if (viewState === 'applied') {
      return (
        <ApplyBlockedScreen message={APPLICATION_BLOCKED_COPY.applied}>
          <Button fullWidth onClick={returnToVacancy}>
            {APPLICATION_NAV_LABELS.toVacancy}
          </Button>
          <Button variant="secondary" fullWidth onClick={() => navigate(ROUTES.APPLICATIONS)}>
            {APPLICATION_NAV_LABELS.myApplications}
          </Button>
        </ApplyBlockedScreen>
      );
    }

    return <ApplyForm vacancy={vacancy} onSubmit={handleSubmit} onCancel={returnToVacancy} />;
  };

  return <div className={styles.page}>{renderContent()}</div>;
}
