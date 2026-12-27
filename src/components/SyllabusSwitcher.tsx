import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { getEnabledSyllabuses } from '../config/catalog';
import { SYLLABUS_BY_ID } from '../data/syllabuses';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { SyllabusId } from '../types/curriculum';

interface SyllabusSwitcherProps {
  selected: SyllabusId;
  onSelect: (id: SyllabusId) => void;
}

export const SyllabusSwitcher: React.FC<SyllabusSwitcherProps> = ({
  selected,
  onSelect,
}) => {
  const enabledSyllabuses = getEnabledSyllabuses().map(
    (item) => SYLLABUS_BY_ID[item.id]
  );

  if (enabledSyllabuses.length <= 1) {
    return null;
  }

  return (
    <View style={styles.container}>
      {enabledSyllabuses.map((item) => {
        const isActive = item.id === selected;
        return (
          <Pressable
            key={item.id}
            onPress={() => onSelect(item.id)}
            style={[
              styles.pill,
              isActive && {
                backgroundColor: item.accentColor,
                borderColor: item.accentColor,
              },
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
          >
            <Text style={[styles.label, isActive && styles.activeLabel]}>
              {item.shortName}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.pill,
    padding: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pill: {
    flex: 1,
    paddingVertical: SPACING.sm + 1,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  activeLabel: {
    color: '#FFFFFF',
  },
});
