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
  cvType: 'Підтримуються лише файли PDF або DOCX',
} as const;

/** Підписи, плейсхолдери та підказки полів B16 */
export const APPLICATION_FIELDS = {
  firstName: { label: 'Ім’я', placeholder: '' },
  lastName: { label: 'Прізвище', placeholder: '' },
  email: { label: 'Email', placeholder: 'name@mail.com' },
  phone: { label: 'Телефон', placeholder: '+380...', helperText: 'Формат: +380XXXXXXXXX' },
  city: { label: 'Місто', placeholder: 'Наприклад: Житомир' },
  experience: { label: 'Досвід', placeholder: 'Наприклад: 1 рік у майстерні' },
  about: { label: 'Про себе', placeholder: 'Кілька слів про твої інтереси' },
} as const;

export const APPLICATION_FORM_COPY = {
  title: 'Твій відгук',
  back: 'Назад',
  vacancy: 'Вакансія',
  company: 'Компанія',
  vacancyId: 'ID вакансії',
  demo: '(демо)',
  privacy: 'Акаунт не створюється. Контакти передаються лише цій компанії.',
  consent:
    'Я погоджуюсь на передачу моїх контактних даних та резюме обраному роботодавцю для розгляду моєї заявки.',
  submit: 'Надіслати відгук',
  cancel: 'Скасувати',
} as const;

export const CV_COPY = {
  title: 'CV / Резюме (необов’язково)',
  hint: `PDF або DOCX, до ${CV_MAX_SIZE_MB} МБ. Для вакансій без досвіду резюме не потрібне.`,
  remove: 'Видалити файл',
} as const;

export const APPLICATION_SUCCESS_COPY = {
  title: 'Твій відгук надіслано!',
  subtitle: 'Компанія отримала твоє звернення. Очікуй на відповідь за контактами, які ти залишив(-ла).',
  company: 'Компанія',
  vacancy: 'Вакансія',
  date: 'Дата відгуку',
  status: 'Статус',
  statusSent: 'Надіслано',
} as const;

export const APPLICATION_BLOCKED_COPY = {
  closed: 'Ця вакансія вже закрита — подати відгук неможливо',
  applied: 'Ти вже надіслав(-ла) відгук на цю вакансію',
} as const;

export const APPLICATION_NAV_LABELS = {
  toVacancy: 'Повернутися до вакансії',
  otherVacancies: 'Переглянути інші професії',
  myApplications: 'Мої відгуки',
} as const;

/** Скільки B17 ігнорує натискання, щоб подвійний тап по «Надіслати» не пропустив екран */
export const SUCCESS_TAP_GUARD_MS = 500;
