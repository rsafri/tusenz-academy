import katex from 'katex';
import {
  DEFAULT_OFFERINGS,
  FEATURE_MATRIX,
  FREE_TIER_LIMITS,
  hasFeatureAccess,
} from '../src/billing/featureConfig';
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

runTest('Local (SL), Cambridge & Edexcel curriculum & quiz integrity', () => {
  const syllabusIds = SYLLABUSES.map((s) => s.id);
  assert(
    syllabusIds.join(',') === 'local_sl,cambridge,edexcel',
    'Expected local_sl, cambridge, and edexcel syllabuses'
  );

  const topicIdSet = new Set(TOPICS.map((t) => t.id));

  for (const id of syllabusIds) {
    const syllTopics = TOPICS.filter((t) => t.syllabusId === id);
    const freeTopics = syllTopics.filter((t) => !t.isPro);
    const proTopics = syllTopics.filter((t) => t.isPro);
    assert(freeTopics.length >= 2, `${id} should have >= 2 free topics`);
    assert(proTopics.length >= 2, `${id} should have >= 2 pro topics`);

    const syllFormulas = FORMULAS.filter((f) => f.syllabusIds.includes(id));
    assert(syllFormulas.some((f) => !f.isPro), `${id} needs free formulas`);
    assert(syllFormulas.some((f) => f.isPro), `${id} needs pro formulas`);

    const syllQuizzes = QUIZ_QUESTIONS.filter((q) => q.syllabusId === id);
    assert(syllQuizzes.length >= 4, `${id} should have >= 4 quiz questions`);
  }

  for (const q of QUIZ_QUESTIONS) {
    assert(
      topicIdSet.has(q.topicId),
      `Quiz ${q.id} references unknown topic ${q.topicId}`
    );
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
