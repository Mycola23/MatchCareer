import { ChevronDown, ChevronUp } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import styles from './VacancyAccordion.module.css';

interface VacancyAccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function VacancyAccordion({ title, defaultOpen = false, children }: VacancyAccordionProps) {
  const [isOpen, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const Icon = isOpen ? ChevronUp : ChevronDown;

  return (
    <section className={styles.accordion}>
      <h2>
        <button
          type="button"
          className={styles.header}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setOpen(!isOpen)}
        >
          {title}
          <Icon size={20} aria-hidden="true" />
        </button>
      </h2>
      <div id={panelId} className={styles.panel} hidden={!isOpen}>
        {children}
      </div>
    </section>
  );
}
