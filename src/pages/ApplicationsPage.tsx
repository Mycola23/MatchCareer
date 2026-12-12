import { Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ApplicationCard } from '@/components/applications/ApplicationCard';
import { ScreenLayout } from '@/components/layout/ScreenLayout';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { APPLICATIONS_COPY } from '@/constants/account';
import { ROUTES } from '@/constants/routes';
import { useAppSelector } from '@/hooks/useAppSelector';
import { selectApplications } from '@/store/selectors';
import styles from './ApplicationsPage.module.css';

export function ApplicationsPage() {
  const navigate = useNavigate();
  const applications = useAppSelector(selectApplications);

  return (
    <ScreenLayout title={APPLICATIONS_COPY.title} subtitle={`${APPLICATIONS_COPY.count}: ${applications.length}`}>
      {applications.length === 0 ? (
        <EmptyState icon={Send} title={APPLICATIONS_COPY.emptyTitle} hint={APPLICATIONS_COPY.emptyHint}>
          <Button fullWidth onClick={() => navigate(ROUTES.REELS)}>
            {APPLICATIONS_COPY.emptyAction}
          </Button>
        </EmptyState>
      ) : (
        <ul className={styles.list}>
          {applications.map((application) => (
            <li key={application.id}>
              <ApplicationCard application={application} />
            </li>
          ))}
        </ul>
      )}
    </ScreenLayout>
  );
}
