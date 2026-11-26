export type PriorityLevel = 'Very High' | 'High' | 'Medium' | 'Low';

export type QuestionTier =
  | 'A. Repeated Verified Past Question'
  | 'B. Recently Asked Question'
  | 'C. High-Probability Syllabus Question'
  | 'D. Additional Practice Question';

export type ExamQuestionCategory =
  | '2 Marks'
  | '5 Marks'
  | 'Long Answer'
  | 'Programming';

export type FlowchartId =
  | 'prime-1-1000'
  | 'factorial'
  | 'sum-odd-digits'
  | 'sum-even-1-to-n'
  | 'reverse-number'
  | 'largest-of-three'
  | 'prime-composite'
  | 'greenhouse-control';

export interface FlowchartConditionRule {
  condition: string;
  meaning: string;
}

export interface FlowchartLesson {
  whatIsAsked: string;
  logicSteps: string[];
  decisionConditions: FlowchartConditionRule[];
  flowchartId: FlowchartId;
  executionWalkthrough: string[];
  program: string;
  output: string;
  examTip?: string;
}

export interface CodeExample {
  question: string;
  concept: string;
  algorithm?: string;
  flowchartId?: FlowchartId;
  program: string;
  language?: 'c' | 'cpp' | 'text';
  output: string;
  explanation: string;
  examTip: string;
}

export interface ProgrammingSolution {
  concept: string;
  algorithm?: string;
  program: string;
  language?: 'c' | 'cpp' | 'text';
  output: string;
  explanation: string;
  examTip: string;
}

export interface NumericalWalkthrough {
  title?: string;
  formula: string;
  symbols: string[];
  exampleProblem: string;
  steps: string[];
  finalAnswer: string;
  flowchartId?: FlowchartId;
}

export interface VerifiedPaperSource {
  curriculum: 'ENCT 101' | 'CT 401' | 'Both ENCT 101 & CT 401';
  sessions: string[];
  appearancesSummary: string;
}

export interface ExamQA {
  id: string;
  tier: QuestionTier;
  category: ExamQuestionCategory;
  priority: PriorityLevel;
  marks: string;
  chapterTopic: string;
  importanceReason: string;
  verifiedSource?: VerifiedPaperSource;
  question: string;
  answerMarkdown?: string;
  programmingSolution?: ProgrammingSolution;
  flowchartLesson?: FlowchartLesson;
  flowchartId?: FlowchartId;
}

export interface TextbookTopic {
  id: string;
  code: string;
  title: string;
  definition?: string;
  explanation?: string;
  syntax?: string;
  numericalWalkthrough?: NumericalWalkthrough;
  importantPoints?: string[];
  codeExamples?: CodeExample[];
}

export interface ChapterPastPaperStats {
  enct101Frequency: string;
  ct401Frequency: string;
  typicalMarks: string;
  repeatedTopics: string[];
  prepareFirst: string[];
  lowerPriorityTopics: string[];
}

export interface TextbookChapter {
  id: string;
  number: number;
  title: string;
  hours: number;
  priority: PriorityLevel;
  priorityRationale: string;
  pastPaperStats: ChapterPastPaperStats;
  summary: string;
  topics: TextbookTopic[];
  questions: ExamQA[];
}

export interface PracticalLabItem {
  labNumber: number;
  title: string;
  description: string;
}
