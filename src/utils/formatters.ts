const INITIALS_LIMIT = 2;
const BYTES_IN_MB = 1024 * 1024;
const MIN_SHOWN_MB = 0.1;

const sizeFormatter = new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 1 });

const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

/** ISO → 12.12.2026 */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '' : dateFormatter.format(date);
}

/** «Tech Industries» → «TI» */
export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, INITIALS_LIMIT)
    .map(word => word.charAt(0).toUpperCase())
    .join('');
}

/** 2 621 440 → «2,5 МБ» */
export function formatFileSize(bytes: number): string {
  const megabytes = bytes / BYTES_IN_MB;
  return megabytes < MIN_SHOWN_MB ? `< ${sizeFormatter.format(MIN_SHOWN_MB)} МБ` : `${sizeFormatter.format(megabytes)} МБ`;
}
