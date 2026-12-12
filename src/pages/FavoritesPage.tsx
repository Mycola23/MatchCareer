import { Link } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { buildVacancyPath } from '@/constants/routes';
import { useAppSelector } from '@/hooks/useAppSelector';
import { MOCK_VACANCIES } from '@/mocks/vacancies';
import { selectLikedIds } from '@/store/selectors';

export function FavoritesPage() {
  const likedIds = useAppSelector(selectLikedIds);
  const liked = MOCK_VACANCIES.filter((vacancy) => likedIds.includes(vacancy.id));

  return (
    <ScreenPlaceholder
      title="Обране"
      screenIds="B18–B19"
      hint={liked.length === 0 ? 'Тут будуть твої улюблені вакансії.' : undefined}
    >
      {liked.map((vacancy) => (
        <Link key={vacancy.id} to={buildVacancyPath(vacancy.id)}>
          {vacancy.title} · {vacancy.companyName}
        </Link>
      ))}
    </ScreenPlaceholder>
  );
}
