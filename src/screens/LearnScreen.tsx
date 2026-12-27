import React, { useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { MediumFilter, SubjectSelector } from '../components/CatalogFilters';
import { ProBadge } from '../components/ProBadge';
import { SyllabusSwitcher } from '../components/SyllabusSwitcher';
import {
  getEnabledLevels,
  getEnabledSubjects,
  hasAdvancedLevelsEnabled,
  isCatalogItemEnabled,
} from '../config/catalog';
import { SYLLABUS_BY_ID } from '../data/syllabuses';
import { TOPICS } from '../data/topics';
import { useProgress } from '../storage/ProgressContext';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { LevelId, MediumId, SubjectId, Topic } from '../types/curriculum';

interface LearnScreenProps {
  onOpenTopic: (topic: Topic) => void;
}

export const LearnScreen: React.FC<LearnScreenProps> = ({ onOpenTopic }) => {
  const { isPro, canUseFeature, openPaywall } = useEntitlement();
  const {
    progress,
    streakDays,
    setPreferredSyllabus,
    toggleBookmark,
  } = useProgress();

  const defaultSubject: SubjectId = getEnabledSubjects()[0]?.id ?? 'maths';
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectId>(defaultSubject);
  const [levelFilter, setLevelFilter] = useState<'all' | LevelId>('all');
  const [mediumFilter, setMediumFilter] = useState<'all' | MediumId>('all');

  const activeSyllabus = SYLLABUS_BY_ID[progress.preferredSyllabus];

  const enabledLevels = useMemo(
    () => getEnabledLevels(progress.preferredSyllabus),
    [progress.preferredSyllabus]
  );

  const activeLevelFilter: 'all' | LevelId =
    levelFilter === 'all' || enabledLevels.some((lvl) => lvl.id === levelFilter)
      ? levelFilter
      : 'all';

  const syllabusTopics = useMemo(
    () =>
      TOPICS.filter(
        (t) =>
          isCatalogItemEnabled(t) &&
          t.syllabusId === progress.preferredSyllabus &&
          t.subjectId === selectedSubject
      ),
    [progress.preferredSyllabus, selectedSubject]
  );

  const visibleTopics = useMemo(() => {
    return syllabusTopics.filter((t) => {
      if (activeLevelFilter !== 'all' && t.levelId !== activeLevelFilter) {
        return false;
      }
      if (mediumFilter !== 'all' && t.medium !== mediumFilter) return false;
      return true;
    });
  }, [syllabusTopics, activeLevelFilter, mediumFilter]);

  const completedInSyllabus = useMemo(
    () =>
      syllabusTopics.filter((t) => progress.completedTopicIds.includes(t.id))
        .length,
    [syllabusTopics, progress.completedTopicIds]
  );

  const completionPct =
    syllabusTopics.length > 0
      ? Math.round((completedInSyllabus / syllabusTopics.length) * 100)
      : 0;

  const handleTopicPress = (topic: Topic) => {
    if (topic.isPro && !canUseFeature('PRO_TOPICS')) {
      openPaywall('PRO_TOPICS');
      return;
    }
    onOpenTopic(topic);
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Tusenz Academy Hero Card */}
      <View style={styles.hero}>
        <View style={styles.heroHeaderRow}>
          <View style={styles.brandGroup}>
            <View style={styles.logoTile}>
              <Image
                source={require('../../assets/tusenz-mark.png')}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <View>
              <Text style={styles.brandTitle}>Tusenz Academy</Text>
              <Text style={styles.brandTagline}>Sense of Knowledge</Text>
            </View>
          </View>
          <Pressable
            onPress={() => openPaywall()}
            style={styles.tierChip}
            accessibilityRole="button"
          >
            <Ionicons
              name={isPro ? 'sparkles' : 'star-outline'}
              size={13}
              color={isPro ? COLORS.amber : '#E2E8F0'}
            />
            <Text style={[styles.tierChipText, isPro && styles.tierChipPro]}>
              {isPro ? 'PRO' : 'FREE'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{streakDays}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>
              {completedInSyllabus}/{syllabusTopics.length}
            </Text>
            <Text style={styles.statLabel}>Units Done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{completionPct}%</Text>
            <Text style={styles.statLabel}>Syllabus Mastery</Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.max(completionPct, 4)}%` },
            ]}
          />
        </View>
      </View>

      {/* Subject Selector (auto-hidden while only 1 subject is enabled) */}
      <SubjectSelector
        selected={selectedSubject}
        onSelect={setSelectedSubject}
      />

      {/* Syllabus Switcher */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Select Syllabus</Text>
        <SyllabusSwitcher
          selected={progress.preferredSyllabus}
          onSelect={setPreferredSyllabus}
        />
        <View
          style={[
            styles.syllabusBanner,
            { backgroundColor: activeSyllabus.softColor },
          ]}
        >
          <View style={styles.syllabusBannerTop}>
            <Text
              style={[
                styles.syllabusName,
                { color: activeSyllabus.accentColor },
              ]}
            >
              {activeSyllabus.fullName}
            </Text>
            <Text
              style={[
                styles.syllabusCode,
                { color: activeSyllabus.accentColor },
              ]}
            >
              {activeSyllabus.regionLabel}
            </Text>
          </View>
          <Text style={styles.syllabusDesc}>{activeSyllabus.description}</Text>
        </View>
      </View>

      {/* Dynamic Level & Medium Filters */}
      <View style={styles.filtersGroup}>
        {enabledLevels.length > 1 ? (
          <View style={styles.filterRow}>
            {[
              { key: 'all' as const, label: 'All Levels' },
              ...enabledLevels.map((lvl) => ({
                key: lvl.id,
                label: lvl.shortName,
              })),
            ].map((tab) => {
              const active = activeLevelFilter === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setLevelFilter(tab.key)}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      active && styles.filterChipTextActive,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        <MediumFilter selected={mediumFilter} onSelect={setMediumFilter} />
      </View>

      {/* Topics List */}
      <View style={styles.topicList}>
        {visibleTopics.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="book-outline"
              size={24}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyTitle}>No units in this filter yet</Text>
            <Text style={styles.emptySub}>
              Lessons for this level or medium are coming soon. Switch back to
              view available units.
            </Text>
            {activeLevelFilter !== 'all' || mediumFilter !== 'all' ? (
              <Pressable
                onPress={() => {
                  setLevelFilter('all');
                  setMediumFilter('all');
                }}
                style={styles.resetFilterBtn}
              >
                <Text style={styles.resetFilterText}>Show All Units</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
        {visibleTopics.map((topic) => {
          const isCompleted = progress.completedTopicIds.includes(topic.id);
          const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);
          const isLocked = topic.isPro && !canUseFeature('PRO_TOPICS');

          return (
            <Pressable
              key={topic.id}
              onPress={() => handleTopicPress(topic)}
              style={({ pressed }) => [
                styles.topicCard,
                isLocked && styles.topicCardLocked,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.topicHeader}>
                <View style={styles.topicMetaRow}>
                  <View
                    style={[
                      styles.levelTag,
                      { backgroundColor: activeSyllabus.softColor },
                    ]}
                  >
                    <Text
                      style={[
                        styles.levelTagText,
                        { color: activeSyllabus.accentColor },
                      ]}
                    >
                      {topic.levelBadge}
                    </Text>
                  </View>
                  {topic.isPro ? (
                    <ProBadge compact />
                  ) : (
                    <View style={styles.freeTag}>
                      <Text style={styles.freeTagText}>FREE</Text>
                    </View>
                  )}
                </View>

                <Pressable
                  onPress={() => toggleBookmark(topic.id)}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel="Toggle topic bookmark"
                >
                  <Ionicons
                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={isBookmarked ? COLORS.teal : COLORS.textMuted}
                  />
                </Pressable>
              </View>

              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.topicSubtitle}>{topic.subtitle}</Text>

              <View style={styles.topicFooter}>
                <View style={styles.footerItem}>
                  <Ionicons
                    name="time-outline"
                    size={14}
                    color={COLORS.textMuted}
                  />
                  <Text style={styles.footerText}>
                    {topic.estimatedMinutes} min read
                  </Text>
                </View>

                <View style={styles.footerItem}>
                  {isLocked ? (
                    <>
                      <Ionicons
                        name="lock-closed"
                        size={14}
                        color={COLORS.amber}
                      />
                      <Text style={[styles.footerText, styles.lockedText]}>
                        Unlock Pro
                      </Text>
                    </>
                  ) : isCompleted ? (
                    <>
                      <Ionicons
                        name="checkmark-circle"
                        size={15}
                        color={COLORS.success}
                      />
                      <Text style={[styles.footerText, styles.doneText]}>
                        Completed
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text style={styles.openText}>Study unit</Text>
                      <Ionicons
                        name="chevron-forward"
                        size={15}
                        color={COLORS.navy}
                      />
                    </>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      {!isPro ? (
        <Pressable
          onPress={() => openPaywall('PRO_TOPICS')}
          style={({ pressed }) => [styles.promoCard, pressed && styles.pressed]}
        >
          <View style={styles.promoCopy}>
            <ProBadge compact label="TUSENZ PRO" />
            <Text style={styles.promoTitle}>
              {hasAdvancedLevelsEnabled()
                ? 'Preparing for A/L, Cambridge 9709, or Edexcel IAL?'
                : 'Aiming higher in Grades 6–9, GCE O/L, or IGCSE?'}
            </Text>
            <Text style={styles.promoSub}>
              {hasAdvancedLevelsEnabled()
                ? 'Unlock advanced Pure & Applied modules, Timed Exam Sprints & full examiner working.'
                : 'Unlock Pro Formula Sheets, Timed Exam Sprints & Exam-Style Worked Solutions offline.'}
            </Text>
          </View>
          <Ionicons name="arrow-forward-circle" size={28} color={COLORS.navy} />
        </Pressable>
      ) : null}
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
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    gap: SPACING.lg,
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  logoTile: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  brandTagline: {
    color: '#A7F3D0',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1,
  },
  tierChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.navyLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: '#1E826A',
  },
  tierChipText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tierChipPro: {
    color: '#FCD34D',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    color: '#D1FAE5',
    fontSize: 11,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#176E5A',
  },
  progressTrack: {
    height: 7,
    backgroundColor: '#146250',
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.amberBorder,
    borderRadius: RADIUS.pill,
  },
  section: {
    gap: SPACING.sm + 2,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  syllabusBanner: {
    borderRadius: RADIUS.lg,
    padding: SPACING.md + 2,
    gap: 4,
  },
  syllabusBannerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  syllabusName: {
    fontSize: 14,
    fontWeight: '800',
  },
  syllabusCode: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  syllabusDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  filtersGroup: {
    gap: SPACING.sm + 2,
  },
  filterRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  filterChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  topicList: {
    gap: SPACING.md,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: SPACING.sm,
  },
  emptyTitle: {
    fontSize: 15,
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
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.tealSoft,
  },
  resetFilterText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.tealDark,
  },
  topicCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  topicCardLocked: {
    backgroundColor: '#FFFDF7',
    borderColor: '#FDE68A',
  },
  pressed: {
    opacity: 0.9,
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topicMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  levelTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  levelTagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  freeTag: {
    backgroundColor: COLORS.successSoft,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  freeTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.success,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  topicSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  topicFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceAlt,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '600',
  },
  lockedText: {
    color: '#B45309',
    fontWeight: '700',
  },
  doneText: {
    color: COLORS.success,
    fontWeight: '700',
  },
  openText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  promoCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: '#FDE68A',
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  promoCopy: {
    flex: 1,
    gap: 5,
    alignItems: 'flex-start',
  },
  promoTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: COLORS.text,
  },
  promoSub: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});
