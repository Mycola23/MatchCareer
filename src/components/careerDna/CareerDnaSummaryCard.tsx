import styles from './CareerDnaSummaryCard.module.css';

interface CareerDnaSummaryCardProps {
  variant: 'lead' | 'neutral';
  label?: string;
  title: string;
  text: string;
}

/** Головна картка результату: лідер-напрям або нейтральне «широке дослідження» */
export function CareerDnaSummaryCard({ variant, label, title, text }: CareerDnaSummaryCardProps) {
  return (
    <section className={`${styles.card} ${styles[variant]}`}>
      {label && <span className={styles.label}>{label}</span>}
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </section>
  );
}
