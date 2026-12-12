/**
 * Перевірка формул проти test_cases з career_match_quiz.json.
 * Запуск: npm run check:quiz  (завершується помилкою, якщо є розбіжності)
 */
import { PARAMETER_IDS } from '@/constants/quiz';
import { MOCK_VACANCIES, toVacancyItem } from '@/mocks/vacancies';
import { QUIZ_PARAMETERS, QUIZ_QUESTIONS, QUIZ_SPEC } from '@/mocks/quizQuestions';
import type { VacancyItem } from '@/types/matching';
import type { InterestScores } from '@/types/quiz';
import type { QuizTestCase } from '@/types/quizSpec';
import { buildCareerDnaResult, calculateCareerDna } from '@/utils/careerDna';
import { getRankedReelsFeed, validateInterestWeights } from '@/utils/matchAlgorithm';

const EPS = 1e-9;
const REQUIRED_CASES = [
  'all_minimum',
  'all_neutral',
  'all_maximum',
  'technical_and_digital',
  'closed_vacancy_excluded',
];

const failures: string[] = [];
const skipped: string[] = [];
let passed = 0;

function check(name: string, ok: boolean, details = ''): void {
  if (ok) {
    passed += 1;
    console.log(`  ✓ ${name}`);
  } else {
    failures.push(`${name}${details ? ` — ${details}` : ''}`);
    console.log(`  ✗ ${name}${details ? ` — ${details}` : ''}`);
  }
}

const close = (a: number, b: number) => Math.abs(a - b) <= EPS;

function answerAll(optionId: string): Record<string, string> {
  return Object.fromEntries(QUIZ_QUESTIONS.map((question) => [question.id, optionId]));
}

function scoresMatch(actual: InterestScores | null, expected: InterestScores): boolean {
  return actual !== null && PARAMETER_IDS.every((parameter) => close(actual[parameter], expected[parameter]));
}

function applyOverrides(vacancies: VacancyItem[], overrides: QuizTestCase['vacancy_overrides']): VacancyItem[] {
  return vacancies.map((vacancy) => {
    const override = overrides?.find((item) => item.vacancy_id === vacancy.id);
    return override ? { ...vacancy, status: override.status } : vacancy;
  });
}

// test_cases завжди перевіряються на demo_vacancies з JSON, а не на реальних вакансіях стрічки
const DEMO_VACANCIES = QUIZ_SPEC.demo_vacancies.map(toVacancyItem);

// ---------- 0. Дані ----------
console.log(`\nДані: ${QUIZ_QUESTIONS.length} питань, ${DEMO_VACANCIES.length} вакансій, ${QUIZ_SPEC.test_cases.length} test_cases`);
check(
  'parameters у JSON = 6 очікуваних напрямів',
  QUIZ_PARAMETERS.length === PARAMETER_IDS.length && PARAMETER_IDS.every((id) => QUIZ_PARAMETERS.some((p) => p.id === id)),
);
check('ваги всіх demo-вакансій валідні (6 ключів, сума 100)', DEMO_VACANCIES.every((v) => validateInterestWeights(v.interestWeights)));
check('невалідні ваги відхиляються', !validateInterestWeights({ human: 50, technical: 49 }) && !validateInterestWeights({ human: 101, technical: -1, symbolic: 0, artistic: 0, nature: 0, digital: 0 }));

// ---------- 1. Синтетичні перевірки формули ----------
console.log('\nФормула S[p] (синтетичні відповіді)');
const questionedParams = PARAMETER_IDS.filter((p) => QUIZ_QUESTIONS.some((q) => q.parameter === p));
const minScores = calculateCareerDna(QUIZ_QUESTIONS, answerAll('1'));
const neutralScores = calculateCareerDna(QUIZ_QUESTIONS, answerAll('3'));
const maxScores = calculateCareerDna(QUIZ_QUESTIONS, answerAll('5'));
check('all_minimum → 0 для напрямів з питаннями', !!minScores && questionedParams.every((p) => close(minScores[p], 0)));
check('all_neutral → 50', !!neutralScores && questionedParams.every((p) => close(neutralScores[p], 50)));
check('all_maximum → 100', !!maxScores && questionedParams.every((p) => close(maxScores[p], 100)));
check('неповні відповіді → null (не нейтральні)', calculateCareerDna(QUIZ_QUESTIONS, { [QUIZ_QUESTIONS[0].id]: '5' }) === null && calculateCareerDna(QUIZ_QUESTIONS, {}) === null);
check('невалідний option id → null', calculateCareerDna(QUIZ_QUESTIONS, { ...answerAll('3'), [QUIZ_QUESTIONS[0].id]: '99' }) === null);

const equal = buildCareerDnaResult(neutralScores ?? ({} as InterestScores));
check('рівні бали → hasEqualScores = true', equal.hasEqualScores);
const lead = buildCareerDnaResult({ ...(neutralScores as InterestScores), technical: 93.75 });
check('єдиний лідер → hasEqualScores = false, лідер першим', !lead.hasEqualScores && lead.ranked[0].parameter === 'technical');
check('displayPercent = round(rawScore)', lead.ranked[0].displayPercent === 94 && close(lead.ranked[0].rawScore, 93.75));

// ---------- 2. test_cases з JSON ----------
console.log('\ntest_cases з career_match_quiz.json');
const byId = new Map(QUIZ_SPEC.test_cases.map((testCase) => [testCase.id, testCase]));

for (const requiredId of REQUIRED_CASES) {
  if (!byId.has(requiredId)) {
    skipped.push(`${requiredId}: немає у наданому JSON`);
    console.log(`  – ${requiredId}: немає у наданому JSON (пропущено)`);
  }
}

function resolveScores(testCase: QuizTestCase, depth = 0): { scores: InterestScores | null; computed: boolean } {
  if (testCase.answers) {
    const covers =
      QUIZ_QUESTIONS.every((q) => testCase.answers?.[q.id] !== undefined) &&
      Object.keys(testCase.answers).length === QUIZ_QUESTIONS.length;
    if (covers) return { scores: calculateCareerDna(QUIZ_QUESTIONS, testCase.answers), computed: true };
  }
  if (testCase.expected_interest_scores) return { scores: testCase.expected_interest_scores, computed: false };
  const base = testCase.based_on ? byId.get(testCase.based_on) : undefined;
  return base && depth < 5 ? resolveScores(base, depth + 1) : { scores: null, computed: false };
}

for (const testCase of QUIZ_SPEC.test_cases) {
  console.log(`\n▶ ${testCase.id}`);

  // 2a. Скоринг із відповідей
  if (testCase.answers && testCase.expected_interest_scores) {
    const answerCount = Object.keys(testCase.answers).length;
    const covers = answerCount === QUIZ_QUESTIONS.length && QUIZ_QUESTIONS.every((q) => testCase.answers?.[q.id] !== undefined);
    if (covers) {
      const actual = calculateCareerDna(QUIZ_QUESTIONS, testCase.answers);
      check('expected_interest_scores', scoresMatch(actual, testCase.expected_interest_scores), JSON.stringify(actual));
    } else {
      const note = `скоринг: у JSON ${QUIZ_QUESTIONS.length} із ${answerCount} питань — перевірка пропущена, далі матчинг іде від expected_interest_scores`;
      skipped.push(`${testCase.id}: ${note}`);
      console.log(`  – ${note}`);
    }
  }

  // 2b. Матчинг і сортування
  if (testCase.expected_ranked_vacancies) {
    const { scores } = resolveScores(testCase);
    if (!scores) {
      check('профіль для матчингу', false, 'немає ні answers, ні expected_interest_scores');
      continue;
    }
    const feed = getRankedReelsFeed(scores, applyOverrides(DEMO_VACANCIES, testCase.vacancy_overrides));
    const expected = testCase.expected_ranked_vacancies;

    check('порядок вакансій', feed.map((r) => r.vacancy.id).join() === expected.map((e) => e.vacancy_id).join(), `${feed.map((r) => r.vacancy.id).join()} ≠ ${expected.map((e) => e.vacancy_id).join()}`);
    check(
      'match_score (точні значення)',
      feed.length === expected.length && feed.every((r, i) => r.matchScore !== null && close(r.matchScore, expected[i].match_score)),
      feed.map((r) => r.matchScore).join(),
    );
  }
}

// ---------- 3. Сортування й фільтри ----------
console.log('\nСортування без тесту та невалідні ваги');
const noTest = getRankedReelsFeed(null, DEMO_VACANCIES);
check('без тесту: matchScore відсутній', noTest.every((r) => r.matchScore === null));
check('без тесту: publishedAt DESC → id ASC', noTest.map((r) => r.vacancy.id).join() === [...DEMO_VACANCIES].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || (a.id < b.id ? -1 : 1)).map((v) => v.id).join());
const withBroken = getRankedReelsFeed(maxScores, [
  { ...DEMO_VACANCIES[0], id: 'broken', interestWeights: { ...DEMO_VACANCIES[0].interestWeights, human: 50 } },
  ...DEMO_VACANCIES,
]);
check('невалідні ваги → після відсортованих, без скору', withBroken[withBroken.length - 1].vacancy.id === 'broken' && withBroken[withBroken.length - 1].matchScore === null);
check('closed/paused виключені', getRankedReelsFeed(maxScores, DEMO_VACANCIES.map((v, i) => ({ ...v, status: i === 0 ? 'paused' : 'closed' }))).length === 0);

// ---------- 4. real_vacancies.json (лише попередження, на результат не впливає) ----------
console.log(`\nreal_vacancies.json: ${MOCK_VACANCIES.length} вакансій`);
const invalidReal = MOCK_VACANCIES.filter((v) => !validateInterestWeights(v.interestWeights)).map((v) => v.id);
const duplicateReal = MOCK_VACANCIES.map((v) => v.id).filter((id, i, ids) => ids.indexOf(id) !== i);
if (invalidReal.length > 0) console.log(`  ⚠ невалідні ваги: ${invalidReal.join(', ')}`);
if (duplicateReal.length > 0) console.log(`  ⚠ повтори vacancy_id: ${duplicateReal.join(', ')}`);
const mediaPaths = MOCK_VACANCIES.flatMap((v) => [v.companyLogoLink, v.reelLink]).filter(Boolean);
console.log(`  файли, які мають бути в public/:\n${[...new Set(mediaPaths)].sort().map((path) => `    ${path}`).join('\n')}`);

// ---------- Підсумок ----------
console.log(`\nПройдено: ${passed}, пропущено: ${skipped.length}, помилок: ${failures.length}`);
skipped.forEach((item) => console.log(`  ↷ ${item}`));
if (failures.length > 0) {
  throw new Error(`Spec check failed:\n${failures.map((item) => ` - ${item}`).join('\n')}`);
}
