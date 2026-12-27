import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { MediumFilter, SubjectSelector } from '../components/CatalogFilters';
import { DiagramCard } from '../components/DiagramCard';
import { MathView } from '../components/MathView';
import { ProBadge } from '../components/ProBadge';
import { ProGate } from '../components/ProGate';
import { SyllabusSwitcher } from '../components/SyllabusSwitcher';
import {
  getEnabledSubjects,
  isCatalogItemEnabled,
} from '../config/catalog';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { SYLLABUS_BY_ID } from '../data/syllabuses';
import { useProgress } from '../storage/ProgressContext';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { MediumId, QuizQuestion, SubjectId, Topic } from '../types/curriculum';

interface PracticeScreenProps {
  initialTopic?: Topic | null;
  onClearInitialTopic?: () => void;
}

const TIMED_SECONDS = 90;

export const PracticeScreen: React.FC<PracticeScreenProps> = ({
  initialTopic,
  onClearInitialTopic,
}) => {
  const { canUseFeature, openPaywall } = useEntitlement();
  const { progress, setPreferredSyllabus, recordQuizAttempt } = useProgress();

  const defaultSubject: SubjectId = getEnabledSubjects()[0]?.id ?? 'maths';
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectId>(defaultSubject);
  const [mediumFilter, setMediumFilter] = useState<'all' | MediumId>('all');
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[] | null>(
    null
  );
  const [timedMode, setTimedMode] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TIMED_SECONDS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [activeSessionTopicId, setActiveSessionTopicId] = useState<string>('mixed');

  const syllabusQuestions = useMemo(
    () =>
      QUIZ_QUESTIONS.filter(
        (q) =>
          isCatalogItemEnabled(q) &&
          q.subjectId === selectedSubject &&
          q.syllabusId === progress.preferredSyllabus &&
          (mediumFilter === 'all' || q.medium === mediumFilter)
      ),
    [progress.preferredSyllabus, selectedSubject, mediumFilter]
  );

  // Auto-start if user clicked "Practice Quiz for This Unit" from TopicDetailScreen
  useEffect(() => {
    if (!initialTopic) return;
    const topicQs = QUIZ_QUESTIONS.filter(
      (q) => isCatalogItemEnabled(q) && q.topicId === initialTopic.id
    );
    const pool =
      topicQs.length > 0
        ? topicQs
        : QUIZ_QUESTIONS.filter(
            (q) =>
              isCatalogItemEnabled(q) &&
              q.subjectId === initialTopic.subjectId &&
              q.syllabusId === initialTopic.syllabusId
          );
    if (pool.length > 0) {
      startQuiz(pool, false, initialTopic.id);
    }
    onClearInitialTopic?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTopic]);

  // Countdown timer when in Timed Exam Mode
  useEffect(() => {
    if (!activeQuestions || !timedMode || finished) return;
    if (secondsLeft <= 0) {
      finishSession(score, activeQuestions.length);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestions, timedMode, finished, secondsLeft]);

  const startQuiz = (
    questions: QuizQuestion[],
    isTimed: boolean,
    topicId = 'mixed'
  ) => {
    if (questions.length === 0) return;
    if (isTimed && !canUseFeature('TIMED_MOCK_EXAMS')) {
      openPaywall('TIMED_MOCK_EXAMS');
      return;
    }
    setActiveQuestions(questions);
    setTimedMode(isTimed);
    setSecondsLeft(TIMED_SECONDS);
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
    setActiveSessionTopicId(topicId);
  };

  const finishSession = (finalScore: number, total: number) => {
    setFinished(true);
    recordQuizAttempt({
      topicId: activeSessionTopicId,
      syllabusId: progress.preferredSyllabus,
      score: finalScore,
      total,
      timedMode,
    });
  };

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null || !activeQuestions) return;
    setSelectedOption(optionIndex);
    const currentQ = activeQuestions[currentIdx];
    if (optionIndex === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!activeQuestions) return;
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx((idx) => idx + 1);
      setSelectedOption(null);
    } else {
      finishSession(score, activeQuestions.length);
    }
  };

  const exitQuiz = () => {
    setActiveQuestions(null);
    setFinished(false);
    setSelectedOption(null);
  };

  // Active Quiz Session UI
  if (activeQuestions) {
    if (finished) {
      const pct = Math.round((score / activeQuestions.length) * 100);
      return (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
        >
          <View style={styles.resultCard}>
            <Ionicons
              name={pct >= 70 ? 'trophy' : 'ribbon'}
              size={44}
              color={pct >= 70 ? COLORS.amber : COLORS.teal}
            />
            <Text style={styles.resultTitle}>Quiz Complete!</Text>
            <Text style={styles.resultScore}>
              {score} / {activeQuestions.length} ({pct}%)
            </Text>
            <Text style={styles.resultSub}>
              {pct >= 75
                ? 'Strong exam accuracy! Keep revising with Tusenz Academy.'
                : 'Good practice run. Review the formulas and try again to hit 80%+.'}
            </Text>

            <View style={styles.resultActions}>
              <Pressable
                onPress={() =>
                  startQuiz(activeQuestions, timedMode, activeSessionTopicId)
                }
                style={styles.primaryBtn}
              >
                <Text style={styles.primaryBtnText}>Retry Quiz</Text>
              </Pressable>
              <Pressable onPress={exitQuiz} style={styles.secondaryBtn}>
                <Text style={styles.secondaryBtnText}>Back to Practice Hub</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      );
    }

    const q = activeQuestions[currentIdx];
    const hasAnswered = selectedOption !== null;
    const isCorrect = selectedOption === q.correctIndex;

    return (
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.quizTopBar}>
          <Pressable onPress={exitQuiz} style={styles.exitBtn}>
            <Ionicons name="close" size={18} color={COLORS.text} />
            <Text style={styles.exitText}>Quit</Text>
          </Pressable>

          <Text style={styles.progressText}>
            Question {currentIdx + 1} / {activeQuestions.length}
          </Text>

          {timedMode ? (
            <View style={styles.timerPill}>
              <Ionicons name="timer-outline" size={14} color={COLORS.error} />
              <Text style={styles.timerText}>{secondsLeft}s</Text>
            </View>
          ) : (
            <View style={styles.scorePill}>
              <Text style={styles.scorePillText}>Score: {score}</Text>
            </View>
          )}
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.qBadge}>
            {q.difficulty === 'exam' ? 'EXAM LEVEL' : 'CORE PRACTICE'}
          </Text>
          <Text style={styles.qPrompt}>{q.prompt}</Text>
          {q.latex ? (
            <View style={styles.qMathBox}>
              <MathView
                latex={q.latex}
                color="#FFFFFF"
                backgroundColor={COLORS.navyLight}
                fontSize={16}
                align="center"
              />
            </View>
          ) : null}
          <DiagramCard
            diagramUrl={q.diagramUrl}
            diagramSource={q.diagramSource}
            caption={q.diagramCaption}
            variant="dark"
            style={styles.qDiagram}
          />
        </View>

        <View style={styles.optionsWrap}>
          {q.options.map((opt, idx) => {
            const isCorrectOption = hasAnswered && idx === q.correctIndex;
            const isWrongSelection =
              hasAnswered && idx === selectedOption && idx !== q.correctIndex;

            return (
              <Pressable
                key={idx}
                onPress={() => handleSelectOption(idx)}
                disabled={hasAnswered}
                style={[
                  styles.optionCard,
                  isCorrectOption && styles.optionCorrect,
                  isWrongSelection && styles.optionWrong,
                ]}
              >
                <View style={styles.optionLetter}>
                  <Text style={styles.optionLetterText}>
                    {String.fromCharCode(65 + idx)}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.optionText,
                    isCorrectOption && styles.optionCorrectText,
                    isWrongSelection && styles.optionWrongText,
                  ]}
                >
                  {opt}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {hasAnswered ? (
          <View style={styles.feedbackSection}>
            <View
              style={[
                styles.feedbackBanner,
                isCorrect ? styles.feedbackOk : styles.feedbackErr,
              ]}
            >
              <Ionicons
                name={isCorrect ? 'checkmark-circle' : 'close-circle'}
                size={20}
                color={isCorrect ? COLORS.success : COLORS.error}
              />
              <View style={styles.feedbackTextWrap}>
                <Text
                  style={[
                    styles.feedbackTitle,
                    { color: isCorrect ? COLORS.success : COLORS.error },
                  ]}
                >
                  {isCorrect ? 'Correct!' : 'Not quite right'}
                </Text>
                <Text style={styles.feedbackHint}>{q.quickHint}</Text>
              </View>
            </View>

            <ProGate
              feature="STEP_BY_STEP_SOLUTIONS"
              title="Examiner Step-by-Step Solution"
              subtitle="Unlock full line-by-line working for every Tusenz Academy quiz question."
            >
              <View style={styles.solutionCard}>
                <View style={styles.solutionHeader}>
                  <Text style={styles.solutionTitle}>Worked Solution</Text>
                  <ProBadge compact />
                </View>
                {q.detailedSolution.map((step, i) => (
                  <Text key={i} style={styles.solutionStep}>
                    {i + 1}. {step}
                  </Text>
                ))}
              </View>
            </ProGate>

            <Pressable onPress={handleNext} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>
                {currentIdx + 1 < activeQuestions.length
                  ? 'Next Question'
                  : 'See Final Score'}
              </Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    );
  }

  // Practice Hub Screen
  const activeSyllabus = SYLLABUS_BY_ID[progress.preferredSyllabus];
  const recentAttempts = progress.quizAttempts.slice(0, 3);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerBlock}>
        <Text style={styles.pageTitle}>Practice & Mock Quizzes</Text>
        <Text style={styles.pageSubtitle}>
          Build exam speed and accuracy for {activeSyllabus.shortName}.
        </Text>
      </View>

      <SubjectSelector
        selected={selectedSubject}
        onSelect={setSelectedSubject}
      />

      <SyllabusSwitcher
        selected={progress.preferredSyllabus}
        onSelect={setPreferredSyllabus}
      />

      <MediumFilter selected={mediumFilter} onSelect={setMediumFilter} />

      {syllabusQuestions.length === 0 ? (
        <View style={styles.emptyCard}>
          <Ionicons
            name="help-circle-outline"
            size={26}
            color={COLORS.textMuted}
          />
          <Text style={styles.emptyTitle}>No practice questions yet</Text>
          <Text style={styles.emptySub}>
            Questions for {activeSyllabus.shortName} in this medium are coming
            soon. Reset your filters to practice available questions.
          </Text>
          {mediumFilter !== 'all' ? (
            <Pressable
              onPress={() => setMediumFilter('all')}
              style={styles.resetFilterBtn}
            >
              <Text style={styles.resetFilterText}>Reset Filters</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <>
          {/* Free Quick Practice */}
          <View style={styles.modeCard}>
            <View style={styles.modeHeader}>
              <View style={styles.freePill}>
                <Text style={styles.freePillText}>FREE MODE</Text>
              </View>
              <Text style={styles.qCount}>
                {syllabusQuestions.length}{' '}
                {syllabusQuestions.length === 1 ? 'Question' : 'Questions'}
              </Text>
            </View>
            <Text style={styles.modeTitle}>Quick Syllabus Practice</Text>
            <Text style={styles.modeDesc}>
              Untimed revision drill with instant answer checks and conceptual
              hints for {activeSyllabus.fullName}.
            </Text>
            <Pressable
              onPress={() => startQuiz(syllabusQuestions, false)}
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="play" size={16} color="#FFFFFF" />
              <Text style={styles.primaryBtnText}>Start Quick Practice</Text>
            </Pressable>
          </View>

          {/* Pro Timed Exam Mode */}
          <View style={[styles.modeCard, styles.proModeCard]}>
            <View style={styles.modeHeader}>
              <ProBadge label="PRO MODE" />
              <Text style={styles.qCount}>{TIMED_SECONDS}s Countdown</Text>
            </View>
            <Text style={styles.modeTitle}>Timed Past-Paper Sprint</Text>
            <Text style={styles.modeDesc}>
              Simulate exam pressure with a live countdown timer and full
              examiner worked solutions after each question.
            </Text>
            <Pressable
              onPress={() => startQuiz(syllabusQuestions, true)}
              style={({ pressed }) => [
                styles.navyBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name={
                  canUseFeature('TIMED_MOCK_EXAMS') ? 'timer' : 'lock-closed'
                }
                size={16}
                color="#FFFFFF"
              />
              <Text style={styles.primaryBtnText}>
                {canUseFeature('TIMED_MOCK_EXAMS')
                  ? 'Launch Timed Sprint'
                  : 'Unlock Timed Sprint'}
              </Text>
            </Pressable>
          </View>
        </>
      )}

      {/* Recent Scores */}
      <View style={styles.recentBlock}>
        <Text style={styles.sectionHeading}>Recent Attempts</Text>
        {recentAttempts.length === 0 ? (
          <View style={styles.emptyRecent}>
            <Text style={styles.emptyRecentText}>
              Complete your first quiz to see offline score history here.
            </Text>
          </View>
        ) : (
          recentAttempts.map((att) => (
            <View key={att.id} style={styles.recentRow}>
              <View>
                <Text style={styles.recentTitle}>
                  {SYLLABUS_BY_ID[att.syllabusId].shortName}{' '}
                  {att.timedMode ? '• Timed Sprint' : '• Quick Practice'}
                </Text>
                <Text style={styles.recentDate}>
                  {new Date(att.completedAt).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.recentScoreBadge}>
                <Text style={styles.recentScoreText}>
                  {att.score}/{att.total}
                </Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.lg,
    paddingBottom: 36,
  },
  headerBlock: {
    gap: 4,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
  },
  pageSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
  resetFilterBtn: {
    marginTop: SPACING.xs,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.tealSoft,
  },
  resetFilterText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.tealDark,
  },
  modeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  proModeCard: {
    backgroundColor: '#FFFDF7',
    borderColor: '#FDE68A',
  },
  modeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  freePill: {
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  freePillText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: COLORS.success,
  },
  qCount: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  modeTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  modeDesc: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 19,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.teal,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
  },
  navyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.navy,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '800',
  },
  secondaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.navy,
  },
  secondaryBtnText: {
    color: COLORS.navy,
    fontSize: 14.5,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.9,
  },
  recentBlock: {
    gap: SPACING.sm + 2,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  emptyRecent: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyRecentText: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  recentRow: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.text,
  },
  recentDate: {
    fontSize: 11.5,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  recentScoreBadge: {
    backgroundColor: COLORS.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  recentScoreText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.tealDark,
  },
  // Quiz Runner Styles
  quizTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surfaceAlt,
  },
  exitText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  progressText: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.errorSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  timerText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.error,
  },
  scorePill: {
    backgroundColor: COLORS.tealSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
  },
  scorePillText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.tealDark,
  },
  questionCard: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  qBadge: {
    color: '#5EEAD4',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  qPrompt: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
  },
  qMathBox: {
    marginTop: SPACING.xs,
    backgroundColor: COLORS.navyLight,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  qDiagram: {
    marginTop: SPACING.xs,
  },
  optionsWrap: {
    gap: SPACING.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  optionCorrect: {
    backgroundColor: COLORS.successSoft,
    borderColor: COLORS.success,
  },
  optionWrong: {
    backgroundColor: COLORS.errorSoft,
    borderColor: COLORS.error,
  },
  optionLetter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.navy,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  optionCorrectText: {
    color: COLORS.success,
    fontWeight: '800',
  },
  optionWrongText: {
    color: COLORS.error,
    fontWeight: '800',
  },
  feedbackSection: {
    gap: SPACING.md,
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
    padding: SPACING.md + 2,
    borderRadius: RADIUS.lg,
  },
  feedbackOk: {
    backgroundColor: COLORS.successSoft,
  },
  feedbackErr: {
    backgroundColor: COLORS.errorSoft,
  },
  feedbackTextWrap: {
    flex: 1,
    gap: 2,
  },
  feedbackTitle: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  feedbackHint: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 18,
  },
  solutionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  solutionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  solutionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  solutionStep: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  resultCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.md,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
  },
  resultScore: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.teal,
  },
  resultSub: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  resultActions: {
    width: '100%',
    gap: SPACING.md,
    marginTop: SPACING.sm,
  },
});
