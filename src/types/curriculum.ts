export type SyllabusId = 'local_sl' | 'cambridge' | 'edexcel';

export type ExamLevel = 'foundation' | 'advanced';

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

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  latex?: string;
  diagramUrl?: string;
  diagramCaption?: string;
  steps: string[];
  finalAnswer: string;
  isPro?: boolean;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  syllabusId: SyllabusId;
  prompt: string;
  latex?: string;
  diagramUrl?: string;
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
  syllabusId: SyllabusId;
  level: ExamLevel;
  levelBadge: string; // e.g., "O/L Grade 11", "IGCSE 0580", "IAL P1"
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isPro: boolean;
  latex?: string;
  diagramUrl?: string;
  diagramCaption?: string;
  summaryPoints: string[];
  keyFormulas: TopicKeyFormula[];
  workedExamples: WorkedExample[];
}

export interface FormulaItem {
  id: string;
  syllabusIds: SyllabusId[];
  category: 'Algebra' | 'Geometry' | 'Trigonometry' | 'Calculus' | 'Mechanics & Stats';
  title: string;
  expression: string;
  latex?: string;
  diagramUrl?: string;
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
