import katex from 'katex';
import {
  DEFAULT_OFFERINGS,
  FEATURE_MATRIX,
  FREE_TIER_LIMITS,
  hasFeatureAccess,
} from '../src/billing/featureConfig';
import {
  getEnabledLevels,
  getEnabledMediums,
  getEnabledSubjects,
  getEnabledSyllabuses,
  isCatalogItemEnabled,
  LEVELS,
  MEDIUMS,
  shouldShowSubjectSelector,
  SUBJECTS,
  SYLLABUS_CATALOG,
} from '../src/config/catalog';
import { FORMULAS } from '../src/data/formulas';
import { QUIZ_QUESTIONS } from '../src/data/quizzes';
import { SYLLABUSES } from '../src/data/syllabuses';
import { TOPICS } from '../src/data/topics';

function assert(condition: unknown, message: string): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function runTest(name: string, fn: () => void): void {
  fn();
  console.log(`PASS: ${name}`);
}

runTest('Free vs Pro feature gating rules', () => {
  const keys = Object.keys(FEATURE_MATRIX) as (keyof typeof FEATURE_MATRIX)[];
  assert(keys.length >= 5, 'Expected at least 5 feature keys');

  for (const key of keys) {
    assert(hasFeatureAccess('free', key) === false, `Free should gate ${key}`);
    assert(hasFeatureAccess('pro', key) === true, `Pro should unlock ${key}`);
  }

  assert(FREE_TIER_LIMITS.maxBookmarks > 0, 'Free bookmark limit must be > 0');
  assert(DEFAULT_OFFERINGS.length >= 3, 'Expected at least 3 Pro plan offerings');
});

runTest('Scalable catalog config defaults and dynamic visibility', () => {
  const enabledSubjects = getEnabledSubjects().map((s) => s.id);
  assert(
    enabledSubjects.join(',') === 'maths',
    'Expected only maths enabled by default'
  );
  assert(
    shouldShowSubjectSelector() === false,
    'Subject selector should auto-hide when only 1 subject is enabled'
  );
  assert(
    SUBJECTS.some((s) => s.id === 'it' && !s.enabled) &&
      SUBJECTS.some((s) => s.id === 'science' && !s.enabled),
    'Expected it and science defined with enabled: false'
  );

  const enabledLevels = getEnabledLevels().map((l) => l.id);
  assert(
    enabledLevels.join(',') === 'lower_secondary,ol_igcse',
    'Expected lower_secondary and ol_igcse enabled by default'
  );
  assert(
    LEVELS.some((l) => l.id === 'ias_ial' && !l.enabled) &&
      LEVELS.some((l) => l.id === 'local_al' && !l.enabled),
    'Expected ias_ial and local_al defined with enabled: false'
  );

  assert(
    getEnabledSyllabuses()
      .map((s) => s.id)
      .join(',') === 'local_sl,cambridge,edexcel',
    'Expected all three syllabuses enabled'
  );
  assert(
    getEnabledMediums()
      .map((m) => m.id)
      .join(',') === 'en,ta,si',
    'Expected en, ta, and si mediums enabled'
  );

  // Disabled A/L items should remain in data files but be hidden by isCatalogItemEnabled
  const alTopics = TOPICS.filter(
    (t) => t.levelId === 'local_al' || t.levelId === 'ias_ial'
  );
  assert(alTopics.length >= 6, 'Expected existing A/L topics preserved in data');
  assert(
    alTopics.every((t) => !isCatalogItemEnabled(t)),
    'A/L topics must stay hidden while A/L levels have enabled: false'
  );

  const alFormulas = FORMULAS.filter(
    (f) => f.levelId === 'local_al' || f.levelId === 'ias_ial'
  );
  assert(alFormulas.length >= 6, 'Expected existing A/L formulas preserved in data');
  assert(
    alFormulas.every((f) => !isCatalogItemEnabled(f)),
    'A/L formulas must stay hidden while A/L levels have enabled: false'
  );
});

runTest('Local (SL), Cambridge & Edexcel curriculum & quiz integrity', () => {
  const syllabusIds = SYLLABUSES.map((s) => s.id);
  assert(
    syllabusIds.join(',') === 'local_sl,cambridge,edexcel',
    'Expected local_sl, cambridge, and edexcel syllabuses'
  );

  const subjectIds = new Set(SUBJECTS.map((s) => s.id));
  const levelIds = new Set(LEVELS.map((l) => l.id));
  const mediumIds = new Set(MEDIUMS.map((m) => m.id));
  const catalogSyllabusIds = new Set(SYLLABUS_CATALOG.map((s) => s.id));

  const topicById = new Map(TOPICS.map((t) => [t.id, t]));

  for (const topic of TOPICS) {
    assert(subjectIds.has(topic.subjectId), `Topic ${topic.id} invalid subjectId`);
    assert(levelIds.has(topic.levelId), `Topic ${topic.id} invalid levelId`);
    assert(catalogSyllabusIds.has(topic.syllabusId), `Topic ${topic.id} invalid syllabusId`);
    assert(mediumIds.has(topic.medium), `Topic ${topic.id} invalid medium`);
  }

  for (const formula of FORMULAS) {
    assert(subjectIds.has(formula.subjectId), `Formula ${formula.id} invalid subjectId`);
    assert(levelIds.has(formula.levelId), `Formula ${formula.id} invalid levelId`);
    assert(mediumIds.has(formula.medium), `Formula ${formula.id} invalid medium`);
  }

  for (const id of syllabusIds) {
    const syllTopics = TOPICS.filter((t) => t.syllabusId === id);
    const freeTopics = syllTopics.filter((t) => !t.isPro);
    const proTopics = syllTopics.filter((t) => t.isPro);
    assert(freeTopics.length >= 2, `${id} should have >= 2 free topics`);
    assert(proTopics.length >= 2, `${id} should have >= 2 pro topics`);

    const enabledOlFormulas = FORMULAS.filter(
      (f) =>
        isCatalogItemEnabled(f) &&
        f.levelId === 'ol_igcse' &&
        f.syllabusIds.includes(id)
    );
    assert(
      enabledOlFormulas.some((f) => !f.isPro),
      `${id} needs enabled O/L & IGCSE free formulas`
    );
    assert(
      enabledOlFormulas.filter((f) => f.isPro).length >= 3,
      `${id} needs >= 3 enabled O/L & IGCSE pro formulas`
    );

    const syllQuizzes = QUIZ_QUESTIONS.filter((q) => q.syllabusId === id);
    assert(syllQuizzes.length >= 4, `${id} should have >= 4 quiz questions`);
  }

  for (const q of QUIZ_QUESTIONS) {
    const linkedTopic = topicById.get(q.topicId);
    assert(linkedTopic, `Quiz ${q.id} references unknown topic ${q.topicId}`);
    assert(subjectIds.has(q.subjectId), `Quiz ${q.id} invalid subjectId`);
    assert(levelIds.has(q.levelId), `Quiz ${q.id} invalid levelId`);
    assert(mediumIds.has(q.medium), `Quiz ${q.id} invalid medium`);
    if (linkedTopic) {
      assert(
        q.subjectId === linkedTopic.subjectId &&
          q.levelId === linkedTopic.levelId &&
          q.syllabusId === linkedTopic.syllabusId &&
          q.medium === linkedTopic.medium,
        `Quiz ${q.id} metadata should match topic ${linkedTopic.id}`
      );
    }
    assert(q.options.length >= 2, `Quiz ${q.id} needs >= 2 options`);
    assert(
      q.correctIndex >= 0 && q.correctIndex < q.options.length,
      `Quiz ${q.id} has out-of-range correctIndex`
    );
    assert(q.detailedSolution.length > 0, `Quiz ${q.id} needs detailedSolution`);
  }
});

runTest('LaTeX formula syntax & KaTeX rendering integrity', () => {
  const verifyLatex = (label: string, latex?: string) => {
    if (!latex) return;
    const html = katex.renderToString(latex, {
      displayMode: true,
      throwOnError: true,
      output: 'html',
    });
    assert(html.includes('katex'), `${label} did not produce KaTeX output`);
  };

  for (const formula of FORMULAS) {
    assert(
      typeof formula.latex === 'string' && formula.latex.trim().length > 0,
      `Formula ${formula.id} is missing a latex string`
    );
    verifyLatex(`Formula ${formula.id}`, formula.latex);
  }

  for (const topic of TOPICS) {
    verifyLatex(`Topic ${topic.id}`, topic.latex);
    for (const kf of topic.keyFormulas) {
      verifyLatex(`Topic ${topic.id} keyFormula ${kf.label}`, kf.latex);
    }
    for (const ex of topic.workedExamples) {
      verifyLatex(`WorkedExample ${ex.id}`, ex.latex);
    }
  }

  for (const q of QUIZ_QUESTIONS) {
    verifyLatex(`Quiz ${q.id}`, q.latex);
  }
});

console.log('All Tusenz Academy integrity tests passed.');
