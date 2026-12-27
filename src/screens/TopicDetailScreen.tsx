import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DiagramCard } from '../components/DiagramCard';
import { MathView } from '../components/MathView';
import { ProBadge } from '../components/ProBadge';
import { ProGate } from '../components/ProGate';
import { SYLLABUS_BY_ID } from '../data/syllabuses';
import { useProgress } from '../storage/ProgressContext';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { Topic } from '../types/curriculum';

interface TopicDetailScreenProps {
  topic: Topic;
  onBack: () => void;
  onPracticeTopic: (topic: Topic) => void;
}

export const TopicDetailScreen: React.FC<TopicDetailScreenProps> = ({
  topic,
  onBack,
  onPracticeTopic,
}) => {
  const { progress, toggleTopicCompleted, toggleBookmark } = useProgress();
  const syllabus = SYLLABUS_BY_ID[topic.syllabusId];
  const isCompleted = progress.completedTopicIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

  return (
    <View style={styles.root}>
      {/* Sticky Header */}
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={styles.iconBtn}
          accessibilityRole="button"
          accessibilityLabel="Back to topics"
        >
          <Ionicons name="arrow-back" size={20} color={COLORS.text} />
        </Pressable>
        <View style={styles.headerTitleWrap}>
          <Text style={styles.headerKicker}>
            {syllabus.shortName} • {topic.levelBadge}
          </Text>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {topic.title}
          </Text>
        </View>
        <Pressable
          onPress={() => toggleBookmark(topic.id)}
          style={styles.iconBtn}
          accessibilityRole="button"
          accessibilityLabel="Bookmark topic"
        >
          <Ionicons
            name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={isBookmarked ? COLORS.teal : COLORS.text}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.bannerCard}>
          <View style={styles.bannerTop}>
            <Text style={styles.topicHeading}>{topic.title}</Text>
            {topic.isPro ? <ProBadge compact /> : null}
          </View>
          <Text style={styles.topicSub}>{topic.subtitle}</Text>
          {topic.latex ? (
            <View style={styles.bannerMathBox}>
              <MathView
                latex={topic.latex}
                color="#FFFFFF"
                backgroundColor={COLORS.navyLight}
                fontSize={15}
                align="center"
              />
            </View>
          ) : null}
        </View>

        <DiagramCard
          diagramUrl={topic.diagramUrl}
          diagramSource={topic.diagramSource}
          caption={topic.diagramCaption}
        />

        {/* Key Concepts */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Core Concepts</Text>
          {topic.summaryPoints.map((point, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>{point}</Text>
            </View>
          ))}
        </View>

        {/* Key Formulas */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Essential Formulas</Text>
          {topic.keyFormulas.map((formula, idx) => (
            <View key={idx} style={styles.formulaRow}>
              <Text style={styles.formulaLabel}>{formula.label}</Text>
              <MathView
                latex={formula.latex}
                fallbackText={formula.expression}
                color={COLORS.navy}
                backgroundColor={COLORS.surfaceAlt}
                fontSize={15.5}
                fallbackStyle={styles.formulaExpr}
              />
            </View>
          ))}
        </View>

        {/* Worked Examples */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionHeading}>Worked Examples</Text>
          {topic.workedExamples.map((example) => {
            const content = (
              <View key={example.id} style={styles.exampleCard}>
                <View style={styles.exampleHeader}>
                  <Text style={styles.exampleTitle}>{example.title}</Text>
                  {example.isPro ? <ProBadge compact /> : null}
                </View>
                <View style={styles.problemBox}>
                  <Text style={styles.problemText}>{example.problem}</Text>
                  {example.latex ? (
                    <MathView
                      latex={example.latex}
                      color={COLORS.navy}
                      backgroundColor={COLORS.surfaceAlt}
                      fontSize={15}
                      style={styles.exampleMath}
                    />
                  ) : null}
                </View>
                <DiagramCard
                  diagramUrl={example.diagramUrl}
                  diagramSource={example.diagramSource}
                  caption={example.diagramCaption}
                />
                <View style={styles.stepsList}>
                  {example.steps.map((step, i) => (
                    <View key={i} style={styles.stepRow}>
                      <Text style={styles.stepNum}>{i + 1}.</Text>
                      <Text style={styles.stepText}>{step}</Text>
                    </View>
                  ))}
                </View>
                <View style={styles.answerPill}>
                  <Text style={styles.answerLabel}>Answer:</Text>
                  <Text style={styles.answerValue}>{example.finalAnswer}</Text>
                </View>
              </View>
            );

            if (example.isPro) {
              return (
                <ProGate
                  key={example.id}
                  feature="STEP_BY_STEP_SOLUTIONS"
                  title={example.title}
                  subtitle="Unlock this Part II exam-style worked example with step-by-step method."
                >
                  {content}
                </ProGate>
              );
            }

            return content;
          })}
        </View>

        {/* Actions */}
        <View style={styles.actionsWrap}>
          <Pressable
            onPress={() => onPracticeTopic(topic)}
            style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}
          >
            <Ionicons name="create-outline" size={18} color="#FFFFFF" />
            <Text style={styles.primaryBtnText}>Practice Quiz for This Unit</Text>
          </Pressable>

          <Pressable
            onPress={() => toggleTopicCompleted(topic.id)}
            style={({ pressed }) => [
              styles.secondaryBtn,
              isCompleted && styles.completedBtn,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={isCompleted ? 'checkmark-circle' : 'checkmark-circle-outline'}
              size={18}
              color={isCompleted ? COLORS.success : COLORS.navy}
            />
            <Text
              style={[
                styles.secondaryBtnText,
                isCompleted && styles.completedBtnText,
              ]}
            >
              {isCompleted ? 'Marked as Completed' : 'Mark Unit Complete'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerKicker: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.lg,
    paddingBottom: 36,
  },
  bannerCard: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    gap: 6,
  },
  bannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  topicHeading: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    flex: 1,
  },
  topicSub: {
    color: '#CBD5E1',
    fontSize: 13.5,
    lineHeight: 19,
  },
  bannerMathBox: {
    marginTop: SPACING.sm,
    backgroundColor: COLORS.navyLight,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  bulletDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.teal,
    marginTop: 7,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 21,
  },
  formulaRow: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: 4,
  },
  formulaLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  formulaExpr: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  sectionBlock: {
    gap: SPACING.md,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  exampleCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  exampleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  exampleTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.navy,
    flex: 1,
  },
  problemBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.teal,
    padding: SPACING.md,
    borderRadius: RADIUS.sm,
    gap: SPACING.xs,
  },
  problemText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 20,
  },
  exampleMath: {
    marginTop: SPACING.xs,
  },
  stepsList: {
    gap: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  stepNum: {
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.tealDark,
    width: 18,
  },
  stepText: {
    flex: 1,
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  answerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.md,
  },
  answerLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.success,
  },
  answerValue: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.success,
  },
  actionsWrap: {
    gap: SPACING.md,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.teal,
    paddingVertical: 14,
    borderRadius: RADIUS.lg,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.navy,
    paddingVertical: 13,
    borderRadius: RADIUS.lg,
  },
  completedBtn: {
    backgroundColor: COLORS.successSoft,
    borderColor: COLORS.success,
  },
  secondaryBtnText: {
    color: COLORS.navy,
    fontSize: 14.5,
    fontWeight: '800',
  },
  completedBtnText: {
    color: COLORS.success,
  },
  pressed: {
    opacity: 0.9,
  },
});
