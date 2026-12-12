import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '@/constants/navigation';
import styles from './BottomNav.module.css';

export type BottomNavVariant = 'light' | 'dark';

interface BottomNavProps {
  variant?: BottomNavVariant;
}

export function BottomNav({ variant = 'light' }: BottomNavProps) {
  return (
    <nav className={`${styles.nav} ${variant === 'dark' ? styles.dark : ''}`} aria-label="Головна навігація">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
        >
          <Icon size={22} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
