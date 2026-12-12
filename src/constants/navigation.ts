import { Heart, Send, User, Video, type LucideIcon } from 'lucide-react';
import { ROUTES } from './routes';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

/** Нижня навігація: Профіль / Відкривай / Обране / Відгуки */
export const NAV_ITEMS: readonly NavItem[] = [
  { to: ROUTES.PROFILE, label: 'Профіль', icon: User },
  { to: ROUTES.REELS, label: 'Відкривай', icon: Video },
  { to: ROUTES.FAVORITES, label: 'Обране', icon: Heart },
  { to: ROUTES.APPLICATIONS, label: 'Відгуки', icon: Send },
];
