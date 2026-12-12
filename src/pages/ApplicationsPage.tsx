import { Link } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { buildVacancyPath } from '@/constants/routes';
import { useAppSelector } from '@/hooks/useAppSelector';
import { selectApplications } from '@/store/selectors';
import { formatDate } from '@/utils/formatters';

export function ApplicationsPage() {
  const applications = useAppSelector(selectApplications);

  return (
    <ScreenPlaceholder
      title="Мої відгуки"
      screenIds="B20–B21"
      hint={applications.length === 0 ? 'Ти ще не надсилав(-ла) відгуків.' : undefined}
    >
      {applications.map((application) => (
        <Link key={application.id} to={buildVacancyPath(application.vacancyId)}>
          {application.vacancyTitle} · {formatDate(application.submittedAt)}
        </Link>
      ))}
    </ScreenPlaceholder>
  );
}
