import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { FREE_TIER_LIMITS } from '../billing/featureConfig';
import { ProBadge } from '../components/ProBadge';
import {
  hasAdvancedLevelsEnabled,
  isCatalogItemEnabled,
} from '../config/catalog';
import { SYLLABUS_BY_ID } from '../data/syllabuses';
import { TOPICS } from '../data/topics';
import { useProgress } from '../storage/ProgressContext';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { Topic } from '../types/curriculum';

interface ProfileScreenProps {
  onOpenTopic: (topic: Topic) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onOpenTopic }) => {
  const {
    isPro,
    entitlement,
    openPaywall,
    setDemoTier,
    supportsDemoToggle,
    canUseFeature,
  } = useEntitlement();
  const { progress, streakDays, resetProgress } = useProgress();
  const advancedLevelsActive = hasAdvancedLevelsEnabled();

  const bookmarkedTopics = TOPICS.filter(
    (t) => isCatalogItemEnabled(t) && progress.bookmarkedTopicIds.includes(t.id)
  );

  const avgScorePct =
    progress.quizAttempts.length > 0
      ? Math.round(
          (progress.quizAttempts.reduce(
            (sum, q) => sum + (q.total > 0 ? q.score / q.total : 0),
            0
          ) /
            progress.quizAttempts.length) *
            100
        )
      : 0;

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Tusenz Academy Plan Card */}
      <View style={styles.planBanner}>
        <View style={styles.planTopRow}>
          <View>
            <Text style={styles.planKicker}>TUSENZ ACADEMY ACCOUNT</Text>
            <Text style={styles.planHeading}>
              {isPro ? 'Tusenz Pro Active' : 'Free Plan (Offline)'}
            </Text>
          </View>
          {isPro ? <ProBadge label="PRO" /> : null}
        </View>
        <Text style={styles.planDesc}>
          {isPro
            ? advancedLevelsActive
              ? `All Sri Lanka A/L, Cambridge 9709 & Edexcel IAL modules unlocked (${entitlement.activeSku ?? 'Pro'}).`
              : `All Grades 6–9, GCE O/L & IGCSE Pro Formula Sheets, Timed Exam Sprints & Exam-Style Worked Solutions unlocked (${entitlement.activeSku ?? 'Pro'}).`
            : advancedLevelsActive
              ? 'Enjoy core O/L & IGCSE topics offline for free. Upgrade anytime when you need A/L units, Timed Exam Sprints & worked solutions.'
              : 'Enjoy core Grades 6–9, GCE O/L & IGCSE topics offline for free. Upgrade anytime for Timed Exam Sprints, Exam-Style Worked Solutions & Pro Formula Sheets.'}
        </Text>

        {!isPro ? (
          <Pressable
            onPress={() => openPaywall()}
            style={({ pressed }) => [styles.upgradeBtn, pressed && styles.pressed]}
          >
            <Ionicons name="sparkles" size={16} color={COLORS.navy} />
            <Text style={styles.upgradeBtnText}>View Tusenz Pro Plans</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Study Summary */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{streakDays}</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{progress.completedTopicIds.length}</Text>
          <Text style={styles.statLabel}>Units Done</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{avgScorePct}%</Text>
          <Text style={styles.statLabel}>Quiz Avg</Text>
        </View>
      </View>

      {/* Bookmarks Section */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Saved Revision Bookmarks</Text>
          <Text style={styles.limitText}>
            {canUseFeature('UNLIMITED_BOOKMARKS')
              ? `${bookmarkedTopics.length} saved • Unlimited`
              : `${bookmarkedTopics.length} / ${FREE_TIER_LIMITS.maxBookmarks} Free`}
          </Text>
        </View>

        {bookmarkedTopics.length === 0 ? (
          <Text style={styles.emptyText}>
            Tap the bookmark icon on any topic to save it here for quick pre-exam
            revision.
          </Text>
        ) : (
          bookmarkedTopics.map((topic) => (
            <Pressable
              key={topic.id}
              onPress={() => {
                if (topic.isPro && !canUseFeature('PRO_TOPICS')) {
                  openPaywall('PRO_TOPICS');
                } else {
                  onOpenTopic(topic);
                }
              }}
              style={styles.bookmarkRow}
            >
              <View style={styles.bookmarkCopy}>
                <Text style={styles.bookmarkTitle}>{topic.title}</Text>
                <Text style={styles.bookmarkSub}>
                  {SYLLABUS_BY_ID[topic.syllabusId].shortName} •{' '}
                  {topic.levelBadge}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.textMuted}
              />
            </Pressable>
          ))
        )}
      </View>

      {/* Developer / Owner Preview Mode Toggle */}
      {supportsDemoToggle ? (
        <View style={styles.devCard}>
          <View style={styles.devRow}>
            <View style={styles.devCopy}>
              <Text style={styles.devTitle}>Preview Mode: Simulate Pro Tier</Text>
              <Text style={styles.devSubtitle}>
                Toggle Free vs. Pro instantly while testing Tusenz Academy before
                connecting Google Play / App Store billing.
              </Text>
            </View>
            <Switch
              value={isPro}
              onValueChange={(next) => setDemoTier(next ? 'pro' : 'free')}
              trackColor={{ false: '#CBD5E1', true: COLORS.teal }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>
      ) : null}

      {/* Institute Branding & Official Logo Card */}
      <View style={styles.card}>
        <View style={styles.logoHeaderWrap}>
          <Image
            source={require('../../assets/tusenz-logo.png')}
            style={styles.fullBrandLogo}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.cardTitle}>About Tusenz Academy</Text>
        <Text style={styles.aboutText}>
          {advancedLevelsActive
            ? 'Sense of Knowledge — dedicated Mathematics coaching & offline digital study tools for Sri Lanka Local (O/L & A/L Combined), Cambridge (IGCSE & 9709), and Pearson Edexcel (IGCSE & IAL) students.'
            : 'Sense of Knowledge — dedicated Mathematics coaching & offline digital study tools for Grades 6–9 (Lower Secondary), Sri Lanka GCE O/L, Cambridge IGCSE (0580), and Pearson Edexcel IGCSE (4MA1) students.'}
        </Text>
        <View style={styles.socialRow}>
          <View style={styles.socialPill}>
            <Ionicons name="globe-outline" size={14} color={COLORS.navy} />
            <Text style={styles.socialText}>@TusenzAcademy</Text>
          </View>
          <View style={styles.socialPill}>
            <Ionicons name="school-outline" size={14} color={COLORS.navy} />
            <Text style={styles.socialText}>v1.0.0 Offline</Text>
          </View>
        </View>
      </View>

      {/* Who Made This App Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Who Made This App</Text>
        <View style={styles.creatorRow}>
          <View style={styles.creatorAvatar}>
            <Text style={styles.creatorInitials}>RS</Text>
          </View>
          <View style={styles.creatorInfo}>
            <Text style={styles.creatorName}>Rifas Safri</Text>
            <Text style={styles.creatorRole}>
              Founder & Creator • Tusenz Academy
            </Text>
          </View>
        </View>
        <Text style={styles.aboutText}>
          Designed and curated by Rifas Safri to give students across Sri Lanka
          and international exam tracks a fast, lightweight Mathematics study
          companion that works anytime, even offline.
        </Text>
      </View>

      <Pressable onPress={resetProgress} style={styles.resetBtn}>
        <Text style={styles.resetBtnText}>Reset Local Study Progress</Text>
      </Pressable>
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
  planBanner: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  planTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  planKicker: {
    color: '#5EEAD4',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  planHeading: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 2,
  },
  planDesc: {
    color: '#CBD5E1',
    fontSize: 13.5,
    lineHeight: 19,
  },
  upgradeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FDE68A',
    paddingVertical: 12,
    borderRadius: RADIUS.lg,
  },
  upgradeBtnText: {
    color: COLORS.navy,
    fontSize: 14.5,
    fontWeight: '800',
  },
  pressed: {
    opacity: 0.9,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.navy,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  limitText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.tealDark,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 19,
  },
  bookmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.surfaceAlt,
  },
  bookmarkCopy: {
    flex: 1,
    gap: 2,
  },
  bookmarkTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  bookmarkSub: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  devCard: {
    backgroundColor: '#F0FDFA',
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: '#99F6E4',
  },
  devRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  devCopy: {
    flex: 1,
    gap: 3,
  },
  devTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.navy,
  },
  devSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  aboutText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  logoHeaderWrap: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    backgroundColor: '#FFFFFF',
    borderRadius: RADIUS.md,
  },
  fullBrandLogo: {
    width: 148,
    height: 148,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  creatorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creatorInitials: {
    color: '#FDE68A',
    fontSize: 16,
    fontWeight: '800',
  },
  creatorInfo: {
    flex: 1,
    gap: 2,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  creatorRole: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.tealDark,
  },
  socialRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  socialPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
  },
  socialText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },
  resetBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  resetBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.error,
  },
});
