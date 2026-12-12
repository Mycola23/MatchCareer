export const CV_MAX_SIZE_MB = 10;
export const CV_MAX_SIZE_BYTES = CV_MAX_SIZE_MB * 1024 * 1024;
export const CV_ACCEPTED_EXTENSIONS = ['.pdf', '.docx'] as const;

/** Формат: +380XXXXXXXXX */
export const PHONE_PATTERN = /^\+380\d{9}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const APPLICATION_ERRORS = {
  required: 'Це поле обов’язкове',
  email: 'Введи коректний email, наприклад name@mail.com',
  phone: 'Формат: +380XXXXXXXXX',
  cvSize: `Файл завеликий. Обери файл до ${CV_MAX_SIZE_MB} МБ`,
  consent: 'Потрібна згода на передачу даних',
} as const;
