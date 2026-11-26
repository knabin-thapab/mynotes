import React from 'react';

export type SemesterNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface SemesterInfo {
  number: SemesterNumber;
  title: string;
  enabled: boolean;
  subjects: SubjectMeta[];
}

export interface SubjectMeta {
  id: string; // e.g. 'math1', 'physics1', 'enex101', 'cprog101'
  code: string; // e.g. 'ENSH 101'
  title: string; // e.g. 'Engineering Mathematics I'
  shortTitle: string; // e.g. 'Math I'
  icon: string; // Lucide icon identifier e.g. 'Binary', 'Atom', 'Zap', 'Terminal'
  accent: {
    color: string; // primary tailwind color key e.g. 'blue', 'amber', 'emerald', 'indigo'
    bgLight: string;
    bgDark: string;
    borderLight: string;
    borderDark: string;
    textLight: string;
    textDark: string;
    gradient: string;
  };
  chapterCount: number;
  hours: number;
  load: () => Promise<SubjectModule>;
}

export interface UnifiedTopic {
  id: string;
  code?: string;
  title: string;
  chapterId: string | number;
  summary?: string;
  raw?: any; // original topic object
}

export interface UnifiedChapter {
  id: string | number;
  number: number;
  title: string;
  hours: number;
  summary: string;
  priorityNote?: string;
  topics: UnifiedTopic[];
  raw?: any; // original chapter object
}

export interface UnifiedFormula {
  id: string;
  chapterId?: string | number;
  chapterTitle?: string;
  topicId?: string;
  name: string;
  latex: string;
  symbols?: string | { symbol: string; meaning: string; unit?: string }[];
  calculates?: string;
  whenToUse?: string;
  examCue?: string;
  miniExample?: string;
}

export interface SolutionStepItem {
  title?: string;
  math?: string;
  explanation?: string;
}

export interface UnifiedSolution {
  given?: string[] | { label: string; original?: string; siValue?: string }[];
  find?: string;
  formula?: string;
  whyFormula?: string;
  steps?: SolutionStepItem[] | string[];
  finalAnswer?: string;
  examTip?: string;
  rawMarkdown?: string;
  codeProgram?: string;
  codeOutput?: string;
  flowchartId?: string;
}

export interface UnifiedQuestion {
  id: string;
  chapterId?: string | number;
  chapterTitle?: string;
  topicName?: string;
  source: string; // e.g. '2081 Baishakh', 'Verified Past Paper'
  marks?: string | number;
  priority?: 'High' | 'Medium' | 'Low' | 'Essential' | 'Core Concept' | 'Very High';
  category?: string; // 'Verified Past Question', 'Syllabus-Based Important', etc.
  question: string;
  questionType?: 'Theory' | 'Derivation' | 'Numerical' | 'Programming' | 'Diagram' | 'General';
  diagramId?: string;
  solution?: UnifiedSolution;
  raw?: any;
}

export interface UnifiedPractice {
  id: string;
  chapterId?: string | number;
  title?: string;
  difficulty?: 'Basic' | 'Intermediate' | 'IOE-Level' | 'IOE Exam-Level';
  question: string;
  hint?: string;
  diagramId?: string;
  solution?: UnifiedSolution;
  finalAnswer?: string;
  numericCheck?: {
    expectedValue: number;
    tolerance: number;
    unit: string;
    promptLabel: string;
  };
  raw?: any;
}

export interface UnifiedLab {
  id: string | number;
  number?: number;
  title: string;
  chapterRef?: string;
  aim: string;
  apparatus?: string[];
  theory?: string[];
  procedure?: string[];
  formulaLatex?: string;
  formulaSymbols?: string[];
  diagramId?: string;
  diagramCaption?: string;
  observationNote?: string;
  observationHeaders?: string[];
  illustrativeRows?: string[][];
  sampleCalculation?: string[];
  result?: string;
  precautions?: string[];
  vivaQA?: { q: string; a: string }[];
  raw?: any;
}

export interface SubjectModule {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  accent: SubjectMeta['accent'];
  hours: number;
  chapters: UnifiedChapter[];
  formulas: UnifiedFormula[];
  questions: UnifiedQuestion[];
  practice: UnifiedPractice[];
  labs: UnifiedLab[];
  revision?: {
    type: 'cprog-final' | 'custom';
    Component?: React.ComponentType<any>;
  };
  TopicRenderer?: React.ComponentType<{
    topic: UnifiedTopic;
    chapter: UnifiedChapter;
    subject: SubjectModule;
    onPrevTopic?: () => void;
    onNextTopic?: () => void;
  }>;
}
