import { useNavigate } from 'react-router-dom';
import { ScreenPlaceholder } from '@/components/layout/ScreenPlaceholder';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

interface NotFoundPageProps {
  title?: string;
  hint?: string;
}

/** Fallback для неіснуючих маршрутів та неіснуючого :id вакансії */
export function NotFoundPage({
  title = 'Сторінку не знайдено',
  hint = 'Можливо, посилання застаріло. Повернись до стрічки й обери іншу професію.',
}: NotFoundPageProps) {
  const navigate = useNavigate();

  return (
    <ScreenPlaceholder title={title} screenIds="404" hint={hint}>
      <Button fullWidth onClick={() => navigate(ROUTES.REELS, { replace: true })}>
        Переглянути інші професії
      </Button>
    </ScreenPlaceholder>
  );
}
