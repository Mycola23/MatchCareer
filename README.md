# career.match (MVP)

> **Don't just find a job. Find your match.** Mobile-first SPA для профорієнтації молоді: тест Career DNA, Reels з компаніями, швидкий відгук без
> резюме.

## Статус

### ✅ Крок 1 — Skeleton (готово)

- Vite 8 + React 19 + TypeScript 6 (strict), alias `@/* → src/*`
- Redux Toolkit store (`candidate` slice) + збереження в `localStorage` (з версіонуванням)
- Маршрутизація (react-router-dom v7), 3 layout-групи: без навігації / Reels (темна) / світла навігація
- Дизайн-токени `src/styles/variables.css`, UI-примітиви `Button`, `Badge`, `ProgressBar`
- `MobileLayout` + `BottomNav` (Профіль / Відкривай / Обране / Відгуки)
- Типи, константи, моки (10 питань тесту, 4 вакансії), `matchAlgorithm.ts` (Жаккар 35/20/20/10/15), `careerDna.ts`
- Сторінки-заглушки B01–B23; `/vacancy/:id` і `/vacancy/:id/apply` обробляють неіснуючий id

### ✅ Крок 2 — Quiz data layer + B01–B06 (готово)

- `src/mocks/career_match_quiz.json` — єдине джерело правди (питання, відповіді, ваги, тексти, demo-вакансії, test_cases). Кількість питань береться з
  даних (`QUIZ_QUESTION_COUNT`).
- Career DNA: `S[p] = 50 + 25·Σ(w·effect)/Σw`, `null` поки не відповідено на всі питання; `rawScore` для логіки, `displayPercent` лише для UI
- Матчинг: `Σ(S[p]·weights[p])/100`, валідація ваг, сортування `matchScore DESC → id ASC`; без тесту — `publishedAt DESC → id ASC`
- Екрани: B01 Onboarding, B02–B04 Quiz (назад / прогрес / шкала 1..5), B05–B06 Career DNA
- `npm run check:quiz` — перевірка формул проти `test_cases` з JSON

### 🚧 Далі (частинами)

1. B07–B12: Reels (свайпи, ❤️/✕, bottom-sheet, підсвітка % Match)
2. B13–B15: сторінка вакансії (Активна / Надіслано / Закрита)
3. B16–B17: форма відгуку (react-hook-form, CV до 10 МБ) + успіх
4. B18–B23: Обране, Мої відгуки, Профіль

## Скоуп

Лише клієнтський шлях кандидата (сценарії A–G, екрани B01–B23). HR-кабінет (H01–H07), адмінка та чат — поза MVP. Без бекенду.

## Запуск

```bash
npm install
npm run dev
npm run build && npm run lint
npm run check:quiz
```

## Правила для AI-агентів

1. **SRP та композиція:** один компонент — одна відповідальність; container (стор/хуки) окремо від presentational; композиція через `children`.
2. **Redux — єдине джерело істини:** без дублювання стану. Профіль для матчингу виводиться селектором (`selectCandidateProfile`), не зберігається.
3. **URL як стан:** id вакансії лише з `useParams` (`useVacancy`); неіснуючий id → `NotFoundPage`.
4. **Типи → `src/types/`, константи → `src/constants/`, моки → `src/mocks/`.** Жодних магічних чисел, шляхів і текстів-опцій у JSX.
5. **Логіка в `src/hooks/` і `src/utils/`.** Побічні ефекти — в `useEffect` з cleanup.
6. **Стилі:** CSS Modules + `var(--token)` з `variables.css`; hex-кодів у компонентах немає. Mobile-first, контейнер `max-width: 430px`.
7. **Перед завершенням:** `npm run build` і `npm run lint` без помилок; HR-функціонал не чіпати.
