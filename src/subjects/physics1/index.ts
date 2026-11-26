import { SubjectModule, UnifiedChapter, UnifiedFormula, UnifiedQuestion, UnifiedLab } from '@/core/types';
import { CHAPTERS } from './data/chapters/index';
import { FORMULA_BOOK } from './data/formulaBook';
import { QUESTION_BANK } from './data/pastQuestions';
import { PRACTICALS } from './data/practicals';
import { PhysicsTopicRenderer } from './TopicRenderer';

export const physics1Module: SubjectModule = {
  id: 'physics1',
  code: 'ENSH 102',
  title: 'Engineering Physics',
  shortTitle: 'Physics',
  accent: {
    color: 'emerald',
    bgLight: 'bg-emerald-50',
    bgDark: 'dark:bg-emerald-950/40',
    borderLight: 'border-emerald-200',
    borderDark: 'dark:border-emerald-800',
    textLight: 'text-emerald-700',
    textDark: 'dark:text-emerald-300',
    gradient: 'from-emerald-600 to-teal-600',
  },
  hours: 60,
  chapters: CHAPTERS.map((ch): UnifiedChapter => ({
    id: ch.id,
    number: ch.id,
    title: ch.title,
    hours: ch.hours,
    summary: ch.overview,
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
    latex: f.latex,
    symbols: f.symbols ? `${f.symbols} (${f.siUnits})` : f.siUnits,
    calculates: f.application,
    whenToUse: f.application,
    miniExample: f.miniExample,
  })),
  questions: QUESTION_BANK.map((q): UnifiedQuestion => ({
    id: q.id,
    chapterId: q.chapterId,
    chapterTitle: q.chapterTitle,
    topicName: q.topicName,
    source: q.examSession || q.sourceRef,
    marks: q.marks,
    priority: q.priority === 'High Priority' ? 'High' : q.priority === 'Medium Priority' ? 'Medium' : 'Low',
    category: q.category,
    question: q.questionText,
    questionType: q.questionType,
    solution: {
      steps: q.solutionSteps,
      finalAnswer: q.finalAnswer,
    },
    raw: q,
  })),
  practice: [],
  labs: PRACTICALS.map((p): UnifiedLab => ({
    id: p.id,
    number: p.id,
    title: p.title,
    chapterRef: p.chapterRef,
    aim: p.aim,
    apparatus: p.apparatus,
    theory: p.theory,
    procedure: p.procedure,
    formulaLatex: p.formulaLatex,
    formulaSymbols: p.formulaSymbols,
    diagramId: p.diagramId,
    observationNote: p.observationNote,
    observationHeaders: p.observationColumns,
    sampleCalculation: p.calculationSteps,
    result: p.resultStatement,
    precautions: p.precautions,
    vivaQA: p.vivaQuestions.map((v) => ({ q: v.question, a: v.answer })),
    raw: p,
  })),
  TopicRenderer: PhysicsTopicRenderer,
};

export default physics1Module;
