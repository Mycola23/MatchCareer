import { ArrowLeft, Lock } from 'lucide-react';
import { useController, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { APPLICATION_ERRORS, APPLICATION_FIELDS, APPLICATION_FORM_COPY } from '@/constants/application';
import type { ApplicationFormValues } from '@/types/application';
import type { VacancyItem } from '@/types/matching';
import { validateCv, validateEmail, validatePhone, validateRequired } from '@/utils/applicationForm';
import { ApplyFormField } from './ApplyFormField';
import { CvDropzone } from './CvDropzone';
import styles from './ApplyForm.module.css';

interface ApplyFormProps {
  vacancy: Pick<VacancyItem, 'id' | 'title' | 'companyName'>;
  onSubmit: (values: ApplicationFormValues) => void;
  onCancel: () => void;
}

const DEFAULT_VALUES: ApplicationFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: '',
  experience: '',
  about: '',
  cv: null,
  consent: false,
};

/** B16 */
export function ApplyForm({ vacancy, onSubmit, onCancel }: ApplyFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<ApplicationFormValues>({ mode: 'onChange', defaultValues: DEFAULT_VALUES });
  const { field: cvField, fieldState: cvState } = useController({
    name: 'cv',
    control,
    rules: { validate: validateCv },
  });

  /** Зв’язує input із підписом і повідомленням під ним */
  const a11y = (name: keyof typeof APPLICATION_FIELDS, hasHelper = false) => ({
    id: name,
    placeholder: APPLICATION_FIELDS[name].placeholder,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] || hasHelper ? `${name}-message` : undefined,
  });

  return (
    <div className={styles.screen}>
      <header className={styles.header}>
        <button type="button" className={styles.back} onClick={onCancel} aria-label={APPLICATION_FORM_COPY.back}>
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <h1 className={styles.title}>{APPLICATION_FORM_COPY.title}</h1>
      </header>

      <div className={styles.context}>
        <p>
          {APPLICATION_FORM_COPY.vacancy}: <strong>{vacancy.title}</strong>
        </p>
        <p>
          {APPLICATION_FORM_COPY.company}: <strong>{vacancy.companyName}</strong>
        </p>
        <p className={styles.vacancyId}>
          {APPLICATION_FORM_COPY.vacancyId}: {vacancy.id} {APPLICATION_FORM_COPY.demo}
        </p>
      </div>

      <p className={styles.privacy}>
        <Lock size={16} aria-hidden="true" />
        {APPLICATION_FORM_COPY.privacy}
      </p>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <ApplyFormField
          id="firstName"
          label={APPLICATION_FIELDS.firstName.label}
          error={errors.firstName?.message}
          required
        >
          <input
            {...a11y('firstName')}
            {...register('firstName', { validate: validateRequired })}
            autoComplete="given-name"
            required
          />
        </ApplyFormField>

        <ApplyFormField
          id="lastName"
          label={APPLICATION_FIELDS.lastName.label}
          error={errors.lastName?.message}
          required
        >
          <input
            {...a11y('lastName')}
            {...register('lastName', { validate: validateRequired })}
            autoComplete="family-name"
            required
          />
        </ApplyFormField>

        <ApplyFormField id="email" label={APPLICATION_FIELDS.email.label} error={errors.email?.message} required>
          <input
            {...a11y('email')}
            {...register('email', { validate: validateEmail })}
            type="email"
            autoComplete="email"
            required
          />
        </ApplyFormField>

        <ApplyFormField
          id="phone"
          label={APPLICATION_FIELDS.phone.label}
          helperText={APPLICATION_FIELDS.phone.helperText}
          error={errors.phone?.message}
          required
        >
          <input
            {...a11y('phone', true)}
            {...register('phone', { validate: validatePhone })}
            type="tel"
            autoComplete="tel"
            required
          />
        </ApplyFormField>

        <ApplyFormField id="city" label={APPLICATION_FIELDS.city.label}>
          <input {...a11y('city')} {...register('city')} autoComplete="address-level2" />
        </ApplyFormField>

        <ApplyFormField id="experience" label={APPLICATION_FIELDS.experience.label}>
          <input {...a11y('experience')} {...register('experience')} />
        </ApplyFormField>

        <ApplyFormField id="about" label={APPLICATION_FIELDS.about.label}>
          <textarea {...a11y('about')} {...register('about')} rows={3} />
        </ApplyFormField>

        <CvDropzone file={cvField.value?.[0] ?? null} error={cvState.error?.message} onChange={cvField.onChange} />

        <div>
          <label className={styles.consent}>
            <input
              type="checkbox"
              {...register('consent', { required: APPLICATION_ERRORS.consent })}
              aria-invalid={Boolean(errors.consent)}
              required
            />
            <span>
              {APPLICATION_FORM_COPY.consent} <span aria-hidden="true">*</span>
            </span>
          </label>
          {errors.consent && (
            <p className={styles.consentError} role="alert">
              {errors.consent.message}
            </p>
          )}
        </div>

        <div className={styles.actions}>
          <Button type="submit" fullWidth disabled={!isValid || isSubmitting}>
            {APPLICATION_FORM_COPY.submit}
          </Button>
          <Button variant="secondary" fullWidth onClick={onCancel}>
            {APPLICATION_FORM_COPY.cancel}
          </Button>
        </div>
      </form>
    </div>
  );
}
