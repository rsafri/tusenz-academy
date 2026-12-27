import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntitlement } from '../billing/EntitlementContext';
import { MediumFilter, SubjectSelector } from '../components/CatalogFilters';
import { DiagramCard } from '../components/DiagramCard';
import { MathView } from '../components/MathView';
import { ProBadge } from '../components/ProBadge';
import { SyllabusSwitcher } from '../components/SyllabusSwitcher';
import {
  getEnabledSubjects,
  isCatalogItemEnabled,
} from '../config/catalog';
import { FORMULAS } from '../data/formulas';
import { useProgress } from '../storage/ProgressContext';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';
import { FormulaItem, MediumId, SubjectId } from '../types/curriculum';

const ALL_CATEGORIES: FormulaItem['category'][] = [
  'Algebra',
  'Geometry',
  'Trigonometry',
  'Calculus',
  'Mechanics & Stats',
];

export const FormulasScreen: React.FC = () => {
  const { canUseFeature, openPaywall } = useEntitlement();
  const { progress, setPreferredSyllabus } = useProgress();
  const defaultSubject: SubjectId = getEnabledSubjects()[0]?.id ?? 'maths';
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectId>(defaultSubject);
  const [mediumFilter, setMediumFilter] = useState<'all' | MediumId>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | FormulaItem['category']>('All');

  const enabledFormulasForSyllabus = useMemo(
    () =>
      FORMULAS.filter(
        (item) =>
          isCatalogItemEnabled(item) &&
          item.subjectId === selectedSubject &&
          item.syllabusIds.includes(progress.preferredSyllabus)
      ),
    [progress.preferredSyllabus, selectedSubject]
  );

  const availableCategories = useMemo<('All' | FormulaItem['category'])[]>(() => {
    const present = new Set(enabledFormulasForSyllabus.map((f) => f.category));
    return ['All', ...ALL_CATEGORIES.filter((cat) => present.has(cat))];
  }, [enabledFormulasForSyllabus]);

  const activeCategory: 'All' | FormulaItem['category'] =
    availableCategories.includes(category) ? category : 'All';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enabledFormulasForSyllabus.filter((item) => {
      if (mediumFilter !== 'all' && item.medium !== mediumFilter) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.expression.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q)
      );
    });
  }, [enabledFormulasForSyllabus, mediumFilter, activeCategory, query]);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerBlock}>
        <Text style={styles.pageTitle}>Offline Formula Sheet</Text>
        <Text style={styles.pageSubtitle}>
          Instant exam-day lookup for Tusenz Academy students — works 100% offline.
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

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search formulas (e.g. quadratic, cosine, cone)…"
          placeholderTextColor={COLORS.textMuted}
          style={styles.searchInput}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {availableCategories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <Pressable
              key={cat}
              onPress={() => setCategory(cat)}
              style={[styles.catChip, active && styles.catChipActive]}
            >
              <Text style={[styles.catText, active && styles.catTextActive]}>
                {cat}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.list}>
        {filtered.map((item) => {
          const locked = item.isPro && !canUseFeature('PRO_FORMULAS');
          return (
            <Pressable
              key={item.id}
              onPress={locked ? () => openPaywall('PRO_FORMULAS') : undefined}
              style={[styles.card, locked && styles.cardLocked]}
            >
              <View style={styles.cardTop}>
                <Text style={styles.catLabel}>{item.category}</Text>
                {item.isPro ? <ProBadge compact /> : null}
              </View>

              <Text style={styles.title}>{item.title}</Text>

              {locked ? (
                <View style={styles.lockedExpr}>
                  <Ionicons name="lock-closed" size={15} color={COLORS.amber} />
                  <Text style={styles.lockedExprText}>
                    Tap to unlock Tusenz Pro Formula Pack
                  </Text>
                </View>
              ) : (
                <>
                  <View style={styles.exprBox}>
                    <MathView
                      latex={item.latex}
                      fallbackText={item.expression}
                      color={COLORS.navy}
                      backgroundColor={COLORS.surfaceAlt}
                      fontSize={16}
                      fallbackStyle={styles.exprText}
                    />
                  </View>
                  <DiagramCard
                    diagramUrl={item.diagramUrl}
                    diagramSource={item.diagramSource}
                    caption={item.diagramCaption}
                  />
                  <Text style={styles.note}>{item.note}</Text>
                </>
              )}
            </Pressable>
          );
        })}

        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              No matching formulas found. Try clearing your search or medium filter.
            </Text>
          </View>
        ) : null}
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
    gap: SPACING.md + 2,
    paddingBottom: 32,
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    paddingVertical: 0,
  },
  categoryRow: {
    gap: SPACING.sm,
    paddingVertical: 2,
  },
  catChip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  catChipActive: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },
  catText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  catTextActive: {
    color: '#FFFFFF',
  },
  list: {
    gap: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  cardLocked: {
    backgroundColor: '#FFFDF7',
    borderColor: '#FDE68A',
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  catLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.tealDark,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.text,
  },
  exprBox: {
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
  },
  exprText: {
    fontSize: 15.5,
    fontWeight: '800',
    color: COLORS.navy,
  },
  note: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  lockedExpr: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.amberSoft,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
  },
  lockedExprText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#92400E',
    flex: 1,
  },
  emptyBox: {
    padding: SPACING.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13.5,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
