export type FontSizeOption = 'sm' | 'md' | 'lg';

export interface FormulaDetail {
  id: string;
  name: string;
  latex: string;
  symbols: { symbol: string; meaning: string; unit: string }[];
  calculates: string;
  whenToUse: string;
  questionCue: string;
}

export interface WorkedExample {
  question: string;
  given: string[];
  toFind: string;
  formulaUsed: string;
  steps: string[];
  finalAnswer: string;
}

export interface TopicSection {
  id: string;
  code: string;
  title: string;
  basicUnderstanding: string;
  realLifeExample?: string;
  examDefinition: string;
  physicalMeaning: string;
  formulas: FormulaDetail[];
  diagramIds?: string[];
  simpleExample?: WorkedExample;
  ioeExample?: WorkedExample;
  examPoints: string[];
}

export interface DerivationStep {
  explanation: string;
  math?: string;
}

export interface Derivation {
  id: string;
  title: string;
  marks: number;
  examFrequencyNote?: string;
  goal: string;
  diagramId?: string;
  basicPrinciple: string;
  assumptions: string[];
  steps: DerivationStep[];
  finalEquation: string;
  conclusionNote?: string;
}

export interface NumericalProblem {
  id: string;
  title: string;
  level: 'Basic' | 'Intermediate' | 'IOE Exam Level';
  sourceNote: string;
  question: string;
  whatQuestionAsks: string;
  givenValues: { label: string; original: string; siValue: string }[];
  siConversionNote: string;
  toCalculate: string;
  selectedFormula: string;
  whyThisFormula: string;
  steps: { description: string; math: string }[];
  finalAnswer: string;
  commonMistakes: string[];
  patternRecognition: string;
}

export interface TheoryQuestion {
  id: string;
  category: 'Definition' | 'Short Answer' | 'Difference Between' | 'Descriptive' | 'Application';
  marks: number;
  question: string;
  answer: string[];
  comparisonTable?: {
    leftHeader: string;
    rightHeader: string;
    rows: [string, string][];
  };
}

export interface ChapterData {
  id: number;
  slug: string;
  numberLabel: string;
  title: string;
  hours: number;
  priorityNote: string;
  overview: string;
  syllabusTopics: string[];
  topics: TopicSection[];
  derivations: Derivation[];
  numericals: NumericalProblem[];
  theoryQuestions: TheoryQuestion[];
  diagramIds: string[];
}

export type QuestionCategory =
  | 'Verified Past Question'
  | 'Syllabus-Based Important'
  | 'Predicted Practice';

export type PriorityLevel = 'High Priority' | 'Medium Priority' | 'Core Concept';

export interface BankQuestion {
  id: string;
  chapterId: number;
  chapterTitle: string;
  topicName: string;
  category: QuestionCategory;
  priority: PriorityLevel;
  examSession?: string;
  marks: number;
  sourceRef: string;
  questionType: 'Theory' | 'Derivation' | 'Numerical' | 'Diagram';
  questionText: string;
  solutionSteps: string[];
  finalAnswer?: string;
}

export interface FormulaBookEntry {
  id: string;
  chapterId: number;
  chapterTitle: string;
  name: string;
  latex: string;
  symbols: string;
  siUnits: string;
  application: string;
  miniExample: string;
}

export interface PracticalExperiment {
  id: number;
  title: string;
  chapterRef: string;
  aim: string;
  apparatus: string[];
  theory: string[];
  formulaLatex: string;
  formulaSymbols: string[];
  diagramId: string;
  procedure: string[];
  observationColumns: string[];
  observationNote: string;
  calculationSteps: string[];
  graphGuide?: string;
  resultStatement: string;
  precautions: string[];
  vivaQuestions: { question: string; answer: string }[];
}
