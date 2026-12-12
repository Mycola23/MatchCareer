import { useState } from 'react';
import { getInitials } from '@/utils/formatters';
import styles from './CompanyAvatar.module.css';

interface CompanyAvatarProps {
  companyName: string;
  logoUrl?: string;
  size?: 'sm' | 'md';
}

/** Логотип компанії в кружечку; без логотипа або при помилці завантаження — ініціали */
export function CompanyAvatar({ companyName, logoUrl = '', size = 'sm' }: CompanyAvatarProps) {
  // Запамʼятовуємо саме URL, щоб інший логотип після помилки знову спробував завантажитися
  const [failedUrl, setFailedUrl] = useState('');
  const hasLogo = logoUrl !== '' && logoUrl !== failedUrl;

  return (
    <span className={`${styles.avatar} ${styles[size]} ${hasLogo ? styles.withLogo : ''}`}>
      {hasLogo ? (
        <img
          className={styles.image}
          src={logoUrl}
          alt={companyName}
          draggable={false}
          onError={() => setFailedUrl(logoUrl)}
        />
      ) : (
        <span aria-hidden="true">{getInitials(companyName)}</span>
      )}
    </span>
  );
}
