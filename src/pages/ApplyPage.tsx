import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { useVacancy } from '@/hooks/useVacancy';
import { NotFoundPage } from './NotFoundPage';

export function ApplyPage() {
  const vacancy = useVacancy();

  if (!vacancy) {
    return <NotFoundPage title="Вакансію не знайдено" hint="Не можемо оформити відгук на неіснуючу вакансію." />;
  }

  return (
    <ScreenPlaceholder
      title="Твій відгук"
      screenIds="B16–B17"
      hint={`Вакансія: ${vacancy.title} · ${vacancy.companyName}`}
    />
  );
}
