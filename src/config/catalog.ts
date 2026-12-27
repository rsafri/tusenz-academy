import {
  LevelConfig,
  LevelId,
  MediumConfig,
  MediumId,
  SubjectConfig,
  SubjectId,
  SyllabusConfig,
  SyllabusId,
} from '../types/curriculum';

/**
 * Central, config-driven catalog for Tusenz Academy.
 *
 * Flip `enabled: true | false` on any subject, level, syllabus, or medium below
 * to show or hide it across the entire app without rewriting screens.
 */

export const SUBJECTS: SubjectConfig[] = [
  {
    id: 'maths',
    name: 'Mathematics',
    shortName: 'Maths',
    description: 'Core, Extended, Combined Pure & Applied Mathematics',
    enabled: true,
  },
  {
    id: 'it',
    name: 'Information Technology',
    shortName: 'IT',
    description: 'ICT, Programming, Databases & Computer Science',
    enabled: false,
  },
  {
    id: 'science',
    name: 'Science',
    shortName: 'Science',
    description: 'Physics, Chemistry & Integrated Science',
    enabled: false,
  },
];

export const LEVELS: LevelConfig[] = [
  {
    id: 'lower_secondary',
    name: 'Grades 6–9',
    shortName: 'Grades 6–9',
    description: 'Lower Secondary foundation (Grades 6 to 9)',
    syllabusIds: ['local_sl', 'cambridge', 'edexcel'],
    enabled: true,
  },
  {
    id: 'ol_igcse',
    name: 'O/L & IGCSE',
    shortName: 'O/L & IGCSE',
    description: 'Sri Lanka GCE O/L, Cambridge IGCSE (0580) & Edexcel IGCSE (4MA1)',
    syllabusIds: ['local_sl', 'cambridge', 'edexcel'],
    enabled: true,
  },
  {
    id: 'ias_ial',
    name: 'Cambridge AS/A Level & Edexcel IAS/IAL',
    shortName: 'AS/A Level & IAL',
    description: 'Cambridge International 9709 & Pearson Edexcel IAS/IAL',
    syllabusIds: ['cambridge', 'edexcel'],
    enabled: false,
  },
  {
    id: 'local_al',
    name: 'Sri Lanka GCE A/L',
    shortName: 'GCE A/L',
    description: 'Sri Lanka National GCE Advanced Level Combined Mathematics',
    syllabusIds: ['local_sl'],
    enabled: false,
  },
];

export const SYLLABUS_CATALOG: SyllabusConfig[] = [
  {
    id: 'local_sl',
    name: 'Sri Lanka Local Syllabus',
    shortName: 'Local (SL)',
    enabled: true,
  },
  {
    id: 'cambridge',
    name: 'Cambridge Assessment (CAIE)',
    shortName: 'Cambridge',
    enabled: true,
  },
  {
    id: 'edexcel',
    name: 'Pearson Edexcel International',
    shortName: 'Edexcel',
    enabled: true,
  },
];

export const MEDIUMS: MediumConfig[] = [
  {
    id: 'en',
    label: 'English',
    nativeLabel: 'English',
    enabled: true,
  },
  {
    id: 'ta',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
    enabled: true,
  },
  {
    id: 'si',
    label: 'Sinhala',
    nativeLabel: 'සිංහල',
    enabled: true,
  },
];

export function getEnabledSubjects(): SubjectConfig[] {
  return SUBJECTS.filter((s) => s.enabled);
}

export function getEnabledLevels(syllabusId?: SyllabusId): LevelConfig[] {
  return LEVELS.filter(
    (l) =>
      l.enabled &&
      (!syllabusId || !l.syllabusIds || l.syllabusIds.includes(syllabusId))
  );
}

export function getEnabledSyllabuses(): SyllabusConfig[] {
  return SYLLABUS_CATALOG.filter((s) => s.enabled);
}

export function getEnabledMediums(): MediumConfig[] {
  return MEDIUMS.filter((m) => m.enabled);
}

export function shouldShowSubjectSelector(): boolean {
  return getEnabledSubjects().length > 1;
}

export function isSubjectEnabled(id: SubjectId): boolean {
  return SUBJECTS.some((s) => s.id === id && s.enabled);
}

export function isLevelEnabled(id: LevelId): boolean {
  return LEVELS.some((l) => l.id === id && l.enabled);
}

export function hasAdvancedLevelsEnabled(): boolean {
  return isLevelEnabled('local_al') || isLevelEnabled('ias_ial');
}

export function isSyllabusEnabled(id: SyllabusId): boolean {
  return SYLLABUS_CATALOG.some((s) => s.id === id && s.enabled);
}

export function isMediumEnabled(id: MediumId): boolean {
  return MEDIUMS.some((m) => m.id === id && m.enabled);
}

export interface CatalogTaggedItem {
  subjectId: SubjectId;
  levelId: LevelId;
  medium: MediumId;
  syllabusId?: SyllabusId;
  syllabusIds?: SyllabusId[];
}

export function isCatalogItemEnabled(item: CatalogTaggedItem): boolean {
  if (!isSubjectEnabled(item.subjectId)) return false;
  if (!isLevelEnabled(item.levelId)) return false;
  if (!isMediumEnabled(item.medium)) return false;
  if (item.syllabusId && !isSyllabusEnabled(item.syllabusId)) return false;
  if (
    item.syllabusIds &&
    !item.syllabusIds.some((id) => isSyllabusEnabled(id))
  ) {
    return false;
  }
  return true;
}

export const ENABLED_SUBJECTS = getEnabledSubjects();
export const ENABLED_LEVELS = getEnabledLevels();
export const ENABLED_SYLLABUSES = getEnabledSyllabuses();
export const ENABLED_MEDIUMS = getEnabledMediums();
