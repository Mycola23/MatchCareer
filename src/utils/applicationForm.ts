import {
  APPLICATION_ERRORS,
  CV_ACCEPTED_EXTENSIONS,
  CV_MAX_SIZE_BYTES,
  EMAIL_PATTERN,
  PHONE_PATTERN,
} from '@/constants/application';
import type { ApplicationFormValues, ApplicationRecord } from '@/types/application';
import type { VacancyItem } from '@/types/matching';

/** Правила повертають `true` або текст помилки (формат `validate` з react-hook-form) */
export function validateRequired(value: string): true | string {
  return value.trim() !== '' || APPLICATION_ERRORS.required;
}

export function validateEmail(value: string): true | string {
  if (value.trim() === '') return APPLICATION_ERRORS.required;
  return EMAIL_PATTERN.test(value.trim()) || APPLICATION_ERRORS.email;
}

export function validatePhone(value: string): true | string {
  if (value.trim() === '') return APPLICATION_ERRORS.required;
  return PHONE_PATTERN.test(value.trim()) || APPLICATION_ERRORS.phone;
}

/** CV необов’язкове; якщо обране — перевіряємо розширення та розмір */
export function validateCv(files: FileList | null): true | string {
  const file = files?.[0];
  if (!file) return true;
  const name = file.name.toLowerCase();
  if (!CV_ACCEPTED_EXTENSIONS.some((extension) => name.endsWith(extension))) return APPLICATION_ERRORS.cvType;
  return file.size <= CV_MAX_SIZE_BYTES || APPLICATION_ERRORS.cvSize;
}

/** crypto.randomUUID є лише в безпечному контексті (не працює по http з телефона в локальній мережі) */
function createApplicationId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Серіалізований запис: сам файл не зберігається, лише його назва */
export function buildApplicationRecord(vacancy: VacancyItem, values: ApplicationFormValues): ApplicationRecord {
  const city = values.city.trim();
  const cvFileName = values.cv?.[0]?.name;

  return {
    id: createApplicationId(),
    vacancyId: vacancy.id,
    vacancyTitle: vacancy.title,
    companyName: vacancy.companyName,
    submittedAt: new Date().toISOString(),
    status: 'sent',
    contact: {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      ...(city && { city }),
    },
    ...(cvFileName && { cvFileName }),
  };
}
