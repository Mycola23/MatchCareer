import type { ReactNode } from 'react';
import styles from './ApplyFormField.module.css';

interface ApplyFormFieldProps {
  /** id поля всередині `children` */
  id: string;
  label: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

/** Підпис, поле та підказка або помилка (id повідомлення: `${id}-message`) */
export function ApplyFormField({ id, label, required = false, helperText, error, children }: ApplyFormFieldProps) {
  const message = error ?? helperText;

  return (
    <div className={`${styles.field} ${error ? styles.invalid : ''}`}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {message && (
        <p id={`${id}-message`} className={styles.message} role={error ? 'alert' : undefined}>
          {message}
        </p>
      )}
    </div>
  );
}
