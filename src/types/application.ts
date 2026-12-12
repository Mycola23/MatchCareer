export type ApplicationStatus = 'sent';

/** Значення полів форми відгуку (B16) */
export interface ApplicationFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  about: string;
  cv: FileList | null;
  consent: boolean;
}

/** Серіалізований запис (без File) — зберігається в Redux + localStorage */
export interface ApplicationRecord {
  id: string;
  vacancyId: string;
  vacancyTitle: string;
  companyName: string;
  submittedAt: string; // ISO
  status: ApplicationStatus;
  contact: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city?: string;
  };
  cvFileName?: string;
}
