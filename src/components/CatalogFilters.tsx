import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  getEnabledMediums,
  getEnabledSubjects,
  shouldShowSubjectSelector,
} from '../config/catalog';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { MediumId, SubjectId } from '../types/curriculum';

interface SubjectSelectorProps {
  selected: SubjectId;
  onSelect: (id: SubjectId) => void;
}

/**
 * Renders a subject selector only when 2+ subjects are enabled in src/config/catalog.ts.
 * Automatically stays hidden while only a single subject (e.g. Maths) is enabled.
 */
export const SubjectSelector: React.FC<SubjectSelectorProps> = ({
  selected,
  onSelect,
}) => {
  if (!shouldShowSubjectSelector()) {
    return null;
  }

  const subjects = getEnabledSubjects();

  return (
    <View style={styles.section}>
      <Text style={styles.label}>Subject</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {subjects.map((subject) => {
          const active = subject.id === selected;
          return (
            <Pressable
              key={subject.id}
              onPress={() => onSelect(subject.id)}
              style={[styles.chip, active && styles.chipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {subject.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

interface MediumFilterProps {
  selected: 'all' | MediumId;
  onSelect: (id: 'all' | MediumId) => void;
}

/**
 * Clean medium filter bar (All | English | Tamil | Sinhala) driven by enabled mediums
 * in src/config/catalog.ts.
 */
export const MediumFilter: React.FC<MediumFilterProps> = ({
  selected,
  onSelect,
}) => {
  const mediums = getEnabledMediums();
  if (mediums.length <= 1) {
    return null;
  }

  const options: { key: 'all' | MediumId; label: string }[] = [
    { key: 'all', label: 'All' },
    ...mediums.map((m) => ({ key: m.id, label: m.label })),
  ];

  return (
    <View style={styles.mediumContainer}>
      <Text style={styles.mediumLabel}>Medium</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {options.map((opt) => {
          const active = selected === opt.key;
          return (
            <Pressable
              key={opt.key}
              onPress={() => onSelect(opt.key)}
              style={[styles.mediumChip, active && styles.mediumChipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Text
                style={[
                  styles.mediumChipText,
                  active && styles.mediumChipTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: SPACING.xs + 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  chipRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  mediumContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  mediumLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  mediumChip: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  mediumChipActive: {
    backgroundColor: COLORS.teal,
    borderColor: COLORS.teal,
  },
  mediumChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  mediumChipTextActive: {
    color: '#FFFFFF',
  },
});
