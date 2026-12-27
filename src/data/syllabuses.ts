import { isLevelEnabled } from '../config/catalog';
import { COLORS } from '../theme/tokens';
import { SyllabusId, SyllabusInfo } from '../types/curriculum';

export function buildSyllabuses(): SyllabusInfo[] {
  const hasLowerSec = isLevelEnabled('lower_secondary');
  const hasLocalAl = isLevelEnabled('local_al');
  const hasIasIal = isLevelEnabled('ias_ial');

  return [
    {
      id: 'local_sl',
      shortName: 'Local (SL)',
      fullName: 'Sri Lanka Local Syllabus',
      regionLabel: hasLocalAl
        ? 'NIE • GCE O/L & A/L'
        : hasLowerSec
          ? 'NIE • Grades 6–9 & GCE O/L'
          : 'NIE • GCE O/L',
      foundationLabel: 'GCE O/L',
      advancedLabel: 'GCE A/L Combined',
      accentColor: COLORS.localSL,
      softColor: COLORS.localSLSoft,
      description: hasLocalAl
        ? 'National syllabus Mathematics for Grades 6–9, GCE O/L (Grades 10–11), and GCE A/L Combined Mathematics (Pure & Applied).'
        : hasLowerSec
          ? 'National syllabus Mathematics for Lower Secondary (Grades 6–9) and GCE O/L (Grades 10–11).'
          : 'National syllabus Mathematics for GCE O/L (Grades 10–11).',
    },
    {
      id: 'cambridge',
      shortName: 'Cambridge',
      fullName: 'Cambridge Assessment (CAIE)',
      regionLabel: hasIasIal
        ? 'IGCSE 0580 & 9709'
        : hasLowerSec
          ? 'Lower Secondary & IGCSE 0580'
          : 'IGCSE 0580',
      foundationLabel: 'IGCSE (0580)',
      advancedLabel: 'AS & A Level (9709)',
      accentColor: COLORS.cambridge,
      softColor: COLORS.cambridgeSoft,
      description: hasIasIal
        ? 'Cambridge Lower Secondary, IGCSE Mathematics (0580) Core/Extended, and International AS & A Level Mathematics (9709).'
        : hasLowerSec
          ? 'Cambridge Lower Secondary (Grades 6–9) and IGCSE Mathematics (0580) Core & Extended.'
          : 'Cambridge IGCSE Mathematics (0580) Core & Extended.',
    },
    {
      id: 'edexcel',
      shortName: 'Edexcel',
      fullName: 'Pearson Edexcel International',
      regionLabel: hasIasIal
        ? 'IGCSE 4MA1 & IAL'
        : hasLowerSec
          ? 'Lower Secondary & IGCSE 4MA1'
          : 'IGCSE 4MA1',
      foundationLabel: 'IGCSE A (4MA1)',
      advancedLabel: 'IAL (P1–P4 / M1)',
      accentColor: COLORS.edexcel,
      softColor: COLORS.edexcelSoft,
      description: hasIasIal
        ? 'Pearson Edexcel Lower Secondary, International GCSE Mathematics A (4MA1), and modular International A Level (IAL) Pure & Mechanics.'
        : hasLowerSec
          ? 'Pearson Edexcel Lower Secondary (Grades 6–9) and International GCSE Mathematics A (4MA1).'
          : 'Pearson Edexcel International GCSE Mathematics A (4MA1).',
    },
  ];
}

export const SYLLABUSES: SyllabusInfo[] = buildSyllabuses();

export const SYLLABUS_BY_ID: Record<SyllabusId, SyllabusInfo> = {
  local_sl: SYLLABUSES[0],
  cambridge: SYLLABUSES[1],
  edexcel: SYLLABUSES[2],
};
