import { SubjectModule, UnifiedChapter, UnifiedFormula, UnifiedQuestion, UnifiedPractice, UnifiedLab } from '@/core/types';
import { ALL_CHAPTERS } from './data/chapters';
import { FORMULA_BOOK } from './data/formulas';
import { EXAM_QUESTION_BANK } from './data/exams';
import { PRACTICE_QUESTIONS } from './data/practice';
import { LAB_EXPERIMENTS } from './data/labs';
import { EnexTopicRenderer } from './TopicRenderer';

export const enex101Module: SubjectModule = {
  id: 'enex101',
  code: 'ENEX 101',
  title: 'Fundamentals of Electrical & Electronics Engineering',
  shortTitle: 'Electrical & Electronics',
  accent: {
    color: 'amber',
    bgLight: 'bg-amber-50',
    bgDark: 'dark:bg-amber-950/40',
    borderLight: 'border-amber-200',
    borderDark: 'dark:border-amber-800',
    textLight: 'text-amber-700',
    textDark: 'dark:text-amber-300',
    gradient: 'from-amber-500 to-orange-600',
  },
  hours: 60,
  chapters: ALL_CHAPTERS.map((ch): UnifiedChapter => ({
    id: ch.id,
    number: ch.id,
    title: ch.title,
    hours: ch.hours,
    summary: ch.shortDescription,
    priorityNote: ch.priorityNote,
    raw: ch,
    topics: ch.topics.map((t) => ({
      id: t.id,
      code: t.code,
      title: t.title,
      chapterId: ch.id,
      raw: t,
    })),
  })),
  formulas: FORMULA_BOOK.map((f): UnifiedFormula => ({
    id: f.id,
    chapterId: f.chapterId,
    chapterTitle: f.chapterTitle,
    name: f.name,
    latex: f.expression,
    symbols: f.symbols ? `${f.symbols} (${f.siUnits})` : f.siUnits,
    calculates: f.application,
    whenToUse: f.application,
    miniExample: f.miniExample,
  })),
  questions: EXAM_QUESTION_BANK.map((q): UnifiedQuestion => ({
    id: q.id,
    chapterId: q.chapterId,
    source: q.yearSession || q.sourceRef || 'IOE Exam',
    marks: q.marks,
    priority: q.priority === 'High' ? 'High' : q.priority === 'Medium' ? 'Medium' : 'Low',
    category: q.category,
    question: q.question,
    diagramId: q.diagramId,
    solution: {
      steps: q.solutionSteps,
      finalAnswer: q.finalAnswer,
      examTip: q.reasonForSelection,
    },
    raw: q,
  })),
  practice: PRACTICE_QUESTIONS.map((p): UnifiedPractice => ({
    id: p.id,
    chapterId: p.chapterId,
    title: p.topicTitle,
    difficulty: p.difficulty === 'IOE Exam-Level' ? 'IOE-Level' : p.difficulty === 'Intermediate' ? 'Intermediate' : 'Basic',
    question: p.question,
    diagramId: p.diagramId,
    hint: p.hint,
    solution: {
      steps: p.solutionSteps,
      finalAnswer: p.finalAnswer,
      whyFormula: p.explanation,
    },
    finalAnswer: p.finalAnswer,
    numericCheck: p.numericCheck,
    raw: p,
  })),
  labs: LAB_EXPERIMENTS.map((l): UnifiedLab => ({
    id: l.number,
    number: l.number,
    title: l.title,
    chapterRef: l.chapterRef,
    aim: l.aim,
    apparatus: l.apparatus,
    theory: l.theory,
    procedure: l.procedure,
    diagramId: l.diagramId,
    diagramCaption: l.diagramCaption,
    observationNote: l.observationNote,
    observationHeaders: l.observationHeaders,
    illustrativeRows: l.illustrativeRows,
    sampleCalculation: l.sampleCalculation,
    result: l.resultStatement,
    precautions: l.precautions,
    vivaQA: l.vivaQA,
    raw: l,
  })),
  TopicRenderer: EnexTopicRenderer,
};

export default enex101Module;
