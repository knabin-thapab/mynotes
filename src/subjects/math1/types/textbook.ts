export type TextSize = 'sm' | 'md' | 'lg' | 'xl';

export type RouteView =
  | {page: 'home'}
  | {page: 'chapter'; chapterId: number; topicId?: string; tab?: 'study' | 'practice' | 'formulas' | 'exams'}
  | {page: 'formulas'; chapterFilter?: number}
  | {page: 'exams'; chapterFilter?: number; categoryFilter?: ExamCategory | 'all'}
  | {page: 'syllabus'};

export type VisualId =
  | 'mvt-tangent'
  | 'lhospital-sinc'
  | 'taylor-series'
  | 'asymptotes-cissoid'
  | 'curvature-circle'
  | 'area-integral'
  | 'volume-revolution'
  | 'centroid-inertia'
  | 'improper-integral'
  | 'ode-rl-circuit'
  | 'ode-mass-spring'
  | 'axes-rotation'
  | 'conics-polar'
  | 'lines-3d-distance'
  | 'sphere-plane-3d'
  | 'cone-cylinder-3d';

export interface FormulaItem {
  id: string;
  chapterId: number;
  topicId: string;
  name: string;
  latex: string;
  symbolMeanings: string[];
  usedFor: string;
  whenToApply: string;
  howToIdentify: string;
  miniExample: string;
}

export interface StepByStepSolution {
  originalQuestion: string;
  whatIsAsked: string;
  conceptIdentified: string;
  formulaSelected: string;
  whyFormulaFits: string;
  givenData: string[];
  requiredResult: string;
  steps: {
    title: string;
    math: string;
    explanation: string;
  }[];
  finalAnswer: string;
  examShortcut?: string;
}

export interface TopicExamQuestion {
  id: string;
  sourceLabel: string;
  marks?: string;
  isVerifiedPast: boolean;
  solution: StepByStepSolution;
}

export interface TextbookTopic {
  id: string;
  syllabusCode: string;
  title: string;
  basicConcept: string[];
  formulas: FormulaItem[];
  visual?: {
    id: VisualId;
    title: string;
    explanation: string;
  };
  simpleExample: StepByStepSolution;
  ioeExample: StepByStepSolution;
  examQuestions: TopicExamQuestion[];
  commonMistakes: {
    mistake: string;
    correction: string;
  }[];
}

export interface ChapterData {
  id: number;
  number: number;
  title: string;
  hours: number;
  summary: string;
  syllabusSubtopics: {code: string; title: string}[];
  topics: TextbookTopic[];
}

export type ExamCategory = 'verified-past' | 'syllabus-important' | 'predicted';
export type PriorityLevel = 'High' | 'Medium' | 'Essential';

export interface ExamBankQuestion {
  id: string;
  chapterId: number;
  topicCode: string;
  topicName: string;
  category: ExamCategory;
  priority: PriorityLevel;
  source: string;
  marks?: string;
  questionLatex: string;
  solution: StepByStepSolution;
}

export interface PracticeProblem {
  id: string;
  chapterId: number;
  topicId: string;
  difficulty: 'Basic' | 'Intermediate' | 'IOE-Level';
  title: string;
  question: string;
  hint: string;
  steps: {
    title: string;
    math: string;
    explanation: string;
  }[];
  finalAnswer: string;
}
