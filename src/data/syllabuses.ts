import { COLORS } from '../theme/tokens';
import { SyllabusId, SyllabusInfo } from '../types/curriculum';

export const SYLLABUSES: SyllabusInfo[] = [
  {
    id: 'local_sl',
    shortName: 'Local (SL)',
    fullName: 'Sri Lanka Local Syllabus',
    regionLabel: 'NIE • GCE O/L & A/L',
    foundationLabel: 'GCE O/L',
    advancedLabel: 'GCE A/L Combined',
    accentColor: COLORS.localSL,
    softColor: COLORS.localSLSoft,
    description:
      'National syllabus Mathematics for GCE O/L (Grades 10–11) and GCE A/L Combined Mathematics (Pure & Applied).',
  },
  {
    id: 'cambridge',
    shortName: 'Cambridge',
    fullName: 'Cambridge Assessment (CAIE)',
    regionLabel: 'IGCSE 0580 & 9709',
    foundationLabel: 'IGCSE (0580)',
    advancedLabel: 'AS & A Level (9709)',
    accentColor: COLORS.cambridge,
    softColor: COLORS.cambridgeSoft,
    description:
      'Cambridge IGCSE Mathematics (0580) Core/Extended and International AS & A Level Mathematics (9709).',
  },
  {
    id: 'edexcel',
    shortName: 'Edexcel',
    fullName: 'Pearson Edexcel International',
    regionLabel: 'IGCSE 4MA1 & IAL',
    foundationLabel: 'IGCSE A (4MA1)',
    advancedLabel: 'IAL (P1–P4 / M1)',
    accentColor: COLORS.edexcel,
    softColor: COLORS.edexcelSoft,
    description:
      'Pearson Edexcel International GCSE Mathematics A (4MA1) and modular International A Level (IAL) Pure & Mechanics.',
  },
];

export const SYLLABUS_BY_ID: Record<SyllabusId, SyllabusInfo> = {
  local_sl: SYLLABUSES[0],
  cambridge: SYLLABUSES[1],
  edexcel: SYLLABUSES[2],
};
