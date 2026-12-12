/**
 * Шляхи з real_vacancies.json, назви яких відрізняються від файлів у public/.
 * Якщо виправити JSON або перейменувати файли, відповідний рядок можна прибрати.
 */
export const MEDIA_PATH_ALIASES: Readonly<Record<string, string>> = {
  '/logos/marketopt.png': '/logos/markettop.png',
  '/reels/marketopt-seller.mp4': '/reels/markettop.mp4',
  '/reels/marketopt-cashier.mp4': '/reels/markettop.mp4',
  '/reels/marketopt-cook.mp4': '/reels/markettop.mp4',
};
