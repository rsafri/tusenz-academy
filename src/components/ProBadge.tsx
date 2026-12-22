import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS } from '../theme/tokens';

interface ProBadgeProps {
  compact?: boolean;
  label?: string;
}

export const ProBadge: React.FC<ProBadgeProps> = ({
  compact = false,
  label = 'PRO',
}) => {
  return (
    <View style={[styles.badge, compact && styles.compact]}>
      <Ionicons name="sparkles" size={compact ? 10 : 12} color={COLORS.amber} />
      <Text style={[styles.text, compact && styles.compactText]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.amberSoft,
    borderWidth: 1,
    borderColor: COLORS.amberBorder,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
  },
  compact: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  text: {
    color: '#92400E',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  compactText: {
    fontSize: 10,
  },
});
