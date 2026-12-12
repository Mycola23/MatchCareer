import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { APPLICATIONS_COPY } from '@/constants/account';
import { buildVacancyPath } from '@/constants/routes';
import type { ApplicationRecord } from '@/types/application';
import { formatDate } from '@/utils/formatters';
import styles from './ApplicationCard.module.css';

interface ApplicationCardProps {
  application: ApplicationRecord;
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  const { contact, cvFileName } = application;

  return (
    <Link className={styles.card} to={buildVacancyPath(application.vacancyId)}>
      <div className={styles.header}>
        <h2 className={styles.title}>{application.vacancyTitle}</h2>
        <Badge variant="primary">{APPLICATIONS_COPY.status}</Badge>
      </div>

      <p className={styles.company}>{application.companyName}</p>
      <p className={styles.muted}>
        {APPLICATIONS_COPY.date}: {formatDate(application.submittedAt)}
      </p>

      <div className={styles.contacts}>
        <p>
          {contact.firstName} {contact.lastName}
        </p>
        <p className={styles.muted}>{contact.email || contact.phone}</p>
        {cvFileName && (
          <p className={styles.muted}>
            {APPLICATIONS_COPY.cv}: {cvFileName}
          </p>
        )}
      </div>
    </Link>
  );
}
