export type SubjectId = 'maths' | 'it' | 'science';

export type LevelId = 'lower_secondary' | 'ol_igcse' | 'ias_ial' | 'local_al';

export type SyllabusId = 'local_sl' | 'cambridge' | 'edexcel';

export type MediumId = 'en' | 'ta' | 'si';

export type ExamLevel = 'foundation' | 'advanced';

export interface SubjectConfig {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  enabled: boolean;
}

export interface LevelConfig {
  id: LevelId;
  name: string;
  shortName: string;
  description: string;
  syllabusIds?: SyllabusId[];
  enabled: boolean;
}

export interface SyllabusConfig {
  id: SyllabusId;
  name: string;
  shortName: string;
  enabled: boolean;
}

export interface MediumConfig {
  id: MediumId;
  label: string;
  nativeLabel: string;
  enabled: boolean;
}

export interface SyllabusInfo {
  id: SyllabusId;
  shortName: string;
  fullName: string;
  regionLabel: string;
  foundationLabel: string; // e.g., "GCE O/L" or "IGCSE (0580)"
  advancedLabel: string;   // e.g., "GCE A/L Combined" or "AS & A Level (9709)"
  accentColor: string;
  softColor: string;
  description: string;
}

export type DiagramAsset = number | { uri: string };

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  latex?: string;
  diagramUrl?: string;
  diagramSource?: DiagramAsset;
  diagramCaption?: string;
  steps: string[];
  finalAnswer: string;
  isPro?: boolean;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  subjectId: SubjectId;
  levelId: LevelId;
  syllabusId: SyllabusId;
  medium: MediumId;
  prompt: string;
  latex?: string;
  diagramUrl?: string;
  diagramSource?: DiagramAsset;
  diagramCaption?: string;
  options: string[];
  correctIndex: number;
  quickHint: string;
  detailedSolution: string[]; // Step-by-step examiner working (Pro feature)
  difficulty: 'core' | 'exam';
}

export interface TopicKeyFormula {
  label: string;
  expression: string;
  latex?: string;
}

export interface Topic {
  id: string;
  subjectId: SubjectId;
  levelId: LevelId;
  syllabusId: SyllabusId;
  medium: MediumId;
  level: ExamLevel;
  levelBadge: string; // e.g., "O/L Grade 11", "IGCSE 0580", "IAL P1"
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isPro: boolean;
  latex?: string;
  diagramUrl?: string;
  diagramSource?: DiagramAsset;
  diagramCaption?: string;
  summaryPoints: string[];
  keyFormulas: TopicKeyFormula[];
  workedExamples: WorkedExample[];
}

export interface FormulaItem {
  id: string;
  subjectId: SubjectId;
  levelId: LevelId;
  syllabusIds: SyllabusId[];
  medium: MediumId;
  category: 'Algebra' | 'Geometry' | 'Trigonometry' | 'Calculus' | 'Mechanics & Stats';
  title: string;
  expression: string;
  latex?: string;
  diagramUrl?: string;
  diagramSource?: DiagramAsset;
  diagramCaption?: string;
  note: string;
  isPro: boolean;
}

export interface QuizAttempt {
  id: string;
  topicId: string;
  syllabusId: SyllabusId;
  score: number;
  total: number;
  timedMode: boolean;
  completedAt: string; // ISO string
}

export interface UserProgressState {
  preferredSyllabus: SyllabusId;
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  quizAttempts: QuizAttempt[];
  studyDays: string[]; // YYYY-MM-DD strings
}
