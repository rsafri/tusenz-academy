import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { FEATURE_MATRIX } from '../billing/featureConfig';
import { FeatureKey } from '../billing/types';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { ProBadge } from './ProBadge';

interface ProGateProps {
  feature: FeatureKey;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

/**
 * Reusable Free/Pro wrapper component.
 * Renders `children` when the user has access; otherwise renders a clean
 * upgrade card that opens the Tusenz Academy Pro paywall.
 */
export const ProGate: React.FC<ProGateProps> = ({
  feature,
  children,
  title,
  subtitle,
}) => {
  const { canUseFeature, openPaywall } = useEntitlement();

  if (canUseFeature(feature)) {
    return <>{children}</>;
  }

  const meta = FEATURE_MATRIX[feature];

  return (
    <Pressable
      onPress={() => openPaywall(feature)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Unlock ${title ?? meta.title} with Tusenz Pro`}
    >
      <View style={styles.headerRow}>
        <View style={styles.lockCircle}>
          <Ionicons name="lock-closed" size={16} color={COLORS.amber} />
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title ?? meta.title}</Text>
          <Text style={styles.subtitle}>{subtitle ?? meta.description}</Text>
        </View>
        <ProBadge compact />
      </View>
      <View style={styles.ctaRow}>
        <Text style={styles.ctaText}>Unlock with Tusenz Pro</Text>
        <Ionicons name="arrow-forward" size={14} color={COLORS.navy} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  pressed: {
    opacity: 0.9,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  lockCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.amberSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
  },
});
