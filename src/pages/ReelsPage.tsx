import { Link } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { Badge } from '@/components/ui/Badge';
import { buildVacancyPath } from '@/constants/routes';
import { useMatchFeed } from '@/hooks/useMatchFeed';

export function ReelsPage() {
  const feed = useMatchFeed();

  return (
    <ScreenPlaceholder title="Відкривай" screenIds="B07–B12" hint={`У стрічці: ${feed.length}`}>
      {feed.map(({ vacancy, matchScore, matchTier }) => (
        <Link key={vacancy.id} to={buildVacancyPath(vacancy.id)}>
          {vacancy.title} · {vacancy.companyName}{' '}
          {matchScore !== null && <Badge variant={matchTier === 'high' ? 'lime' : 'primary'}>{Math.round(matchScore)}%</Badge>}
        </Link>
      ))}
    </ScreenPlaceholder>
  );
}
