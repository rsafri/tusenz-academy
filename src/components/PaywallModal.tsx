import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { FEATURE_MATRIX } from '../billing/featureConfig';
import { hasAdvancedLevelsEnabled } from '../config/catalog';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { ProBadge } from './ProBadge';

export const PaywallModal: React.FC = () => {
  const {
    paywallVisible,
    paywallReasonFeature,
    closePaywall,
    offerings,
    purchasePlan,
    restorePurchases,
    isPro,
  } = useEntitlement();
  const advancedLevelsActive = hasAdvancedLevelsEnabled();

  const [selectedSku, setSelectedSku] = useState<string>(
    offerings[0]?.sku ?? 'tusenz_pro_term_pass'
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const reasonMeta = paywallReasonFeature
    ? FEATURE_MATRIX[paywallReasonFeature]
    : null;

  const handlePurchase = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const result = await purchasePlan(selectedSku);
      if (!result.success && result.message) {
        setStatusMessage(result.message);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      const result = await restorePurchases();
      if (result.message) {
        setStatusMessage(result.message);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      visible={paywallVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={closePaywall}
    >
      <View style={styles.root}>
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <Image
              source={require('../../assets/tusenz-mark.png')}
              style={styles.paywallLogo}
              resizeMode="contain"
            />
            <ProBadge label="TUSENZ PRO" />
          </View>
          <Pressable
            onPress={closePaywall}
            style={styles.closeBtn}
            accessibilityRole="button"
            accessibilityLabel="Close upgrade screen"
          >
            <Ionicons name="close" size={22} color={COLORS.text} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroCard}>
            <Text style={styles.heroTitle}>
              Master Sri Lanka, Cambridge & Edexcel Maths
            </Text>
            <Text style={styles.heroSubtitle}>
              {reasonMeta
                ? advancedLevelsActive
                  ? `Upgrade to unlock "${reasonMeta.title}" plus every A/L, 9709 & IAL module offline.`
                  : `Upgrade to unlock "${reasonMeta.title}" along with Pro Formula Sheets, Timed Exam Sprints & Exam-Style Worked Solutions for Grades 6–9, GCE O/L & IGCSE.`
                : advancedLevelsActive
                  ? 'Keep the lightweight Free foundation forever, or upgrade anytime for A/L modules, Timed Exam Sprints & step-by-step worked solutions.'
                  : 'Keep the lightweight Free foundation forever, or upgrade anytime for Timed Exam Sprints, Exam-Style Worked Solutions & Pro Formula Sheets.'}
            </Text>
          </View>

          <View style={styles.featureList}>
            {Object.values(FEATURE_MATRIX).map((feat) => (
              <View key={feat.key} style={styles.featureItem}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={14} color={COLORS.tealDark} />
                </View>
                <View style={styles.featureCopy}>
                  <Text style={styles.featureTitle}>{feat.title}</Text>
                  <Text style={styles.featureDesc}>{feat.description}</Text>
                </View>
              </View>
            ))}
          </View>

          <Text style={styles.sectionHeading}>Choose a Plan</Text>
          <View style={styles.plansWrap}>
            {offerings.map((plan) => {
              const active = plan.sku === selectedSku;
              return (
                <Pressable
                  key={plan.sku}
                  onPress={() => setSelectedSku(plan.sku)}
                  style={[styles.planCard, active && styles.planCardActive]}
                >
                  <View style={styles.planTop}>
                    <View style={styles.planLeft}>
                      <Text style={styles.planTitle}>{plan.title}</Text>
                      <Text style={styles.planSubtitle}>{plan.subtitle}</Text>
                    </View>
                    <View style={styles.priceBox}>
                      <Text style={styles.priceLkr}>{plan.priceLkr}</Text>
                      <Text style={styles.priceUsd}>approx. {plan.priceUsd}</Text>
                    </View>
                  </View>
                  {plan.badge ? (
                    <View style={styles.planBadge}>
                      <Text style={styles.planBadgeText}>{plan.badge}</Text>
                    </View>
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {statusMessage ? (
            <View style={styles.statusBanner}>
              <Text style={styles.statusText}>{statusMessage}</Text>
            </View>
          ) : null}

          <Pressable
            onPress={handlePurchase}
            disabled={busy || isPro}
            style={({ pressed }) => [
              styles.primaryBtn,
              (busy || isPro) && styles.disabledBtn,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.primaryBtnText}>
              {isPro
                ? 'Tusenz Pro is Active'
                : busy
                ? 'Activating…'
                : 'Continue & Unlock Pro (Preview)'}
            </Text>
          </Pressable>

          <Pressable onPress={handleRestore} disabled={busy} style={styles.restoreBtn}>
            <Text style={styles.restoreText}>Restore Previous Purchases</Text>
          </Pressable>

          <Text style={styles.footnote}>
            Preview Billing Mode: No real charge is made yet. Plug in Google Play
            Billing / App Store IAP via src/billing/billingService.ts when ready
            to publish.
          </Text>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  paywallLogo: {
    width: 30,
    height: 30,
    borderRadius: 8,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: SPACING.lg,
    gap: SPACING.lg,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: COLORS.navy,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  heroSubtitle: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 20,
  },
  featureList: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  featureCopy: {
    flex: 1,
    gap: 2,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  featureDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
  sectionHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  plansWrap: {
    gap: SPACING.md,
  },
  planCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  planCardActive: {
    borderColor: COLORS.teal,
    backgroundColor: '#F0FDFA',
  },
  planTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  planLeft: {
    flex: 1,
    gap: 3,
  },
  planTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  planSubtitle: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
  },
  priceBox: {
    alignItems: 'flex-end',
  },
  priceLkr: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.navy,
  },
  priceUsd: {
    fontSize: 11.5,
    color: COLORS.textMuted,
  },
  planBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.amberSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
  },
  planBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#92400E',
    letterSpacing: 0.4,
  },
  statusBanner: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  statusText: {
    fontSize: 13,
    color: COLORS.text,
    textAlign: 'center',
  },
  primaryBtn: {
    backgroundColor: COLORS.teal,
    borderRadius: RADIUS.lg,
    paddingVertical: 15,
    alignItems: 'center',
  },
  disabledBtn: {
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.9,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  restoreBtn: {
    paddingVertical: SPACING.sm,
    alignItems: 'center',
  },
  restoreText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.navy,
  },
  footnote: {
    fontSize: 11.5,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
