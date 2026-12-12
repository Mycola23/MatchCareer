import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { APPLICATION_NAV_LABELS, APPLICATION_SUCCESS_COPY, SUCCESS_TAP_GUARD_MS } from '@/constants/application';
import type { ApplicationRecord } from '@/types/application';
import { formatDate } from '@/utils/formatters';
import styles from './ApplySuccessScreen.module.css';

interface ApplySuccessScreenProps {
  application: ApplicationRecord;
  onBackToVacancy: () => void;
  onOpenApplications: () => void;
}

/** B17 */
export function ApplySuccessScreen({ application, onBackToVacancy, onOpenApplications }: ApplySuccessScreenProps) {
  // Кнопки B17 з’являються на місці «Надіслати», тому другий тап не повинен їх натиснути
  const shownAt = useRef(Number.POSITIVE_INFINITY);
  useEffect(() => {
    shownAt.current = performance.now();
  }, []);
  const runAfterGuard = (action: () => void) => {
    if (performance.now() - shownAt.current >= SUCCESS_TAP_GUARD_MS) action();
  };

  const rows = [
    { label: APPLICATION_SUCCESS_COPY.company, value: application.companyName },
    { label: APPLICATION_SUCCESS_COPY.vacancy, value: application.vacancyTitle },
    { label: APPLICATION_SUCCESS_COPY.date, value: formatDate(application.submittedAt) },
    {
      label: APPLICATION_SUCCESS_COPY.status,
      value: <Badge variant="primary">{APPLICATION_SUCCESS_COPY.statusSent}</Badge>,
    },
  ];

  return (
    <div className={styles.screen}>
      <div className={styles.hero}>
        <span className={styles.check}>
          <Check size={48} aria-hidden="true" />
        </span>
        <h1 className={styles.title}>{APPLICATION_SUCCESS_COPY.title}</h1>
        <p className={styles.subtitle}>{APPLICATION_SUCCESS_COPY.subtitle}</p>
      </div>

      <dl className={styles.summary}>
        {rows.map(({ label, value }) => (
          <div key={label} className={styles.row}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.actions}>
        <Button fullWidth onClick={() => runAfterGuard(onBackToVacancy)}>
          {APPLICATION_NAV_LABELS.toVacancy}
        </Button>
        <Button variant="secondary" fullWidth onClick={() => runAfterGuard(onOpenApplications)}>
          {APPLICATION_NAV_LABELS.myApplications}
        </Button>
      </div>
    </div>
  );
}
