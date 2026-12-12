import { Link } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { buildApplyPath } from '@/constants/routes';
import { useVacancy } from '@/hooks/useVacancy';
import { NotFoundPage } from './NotFoundPage';

export function VacancyPage() {
  const vacancy = useVacancy();

  if (!vacancy) {
    return <NotFoundPage title="Вакансію не знайдено" hint="Такої вакансії немає або її вже видалено." />;
  }

  return (
    <ScreenPlaceholder title={vacancy.title} screenIds="B13–B15" hint={vacancy.companyName}>
      <Link to={buildApplyPath(vacancy.id)}>Відгукнутися на вакансію</Link>
    </ScreenPlaceholder>
  );
}
