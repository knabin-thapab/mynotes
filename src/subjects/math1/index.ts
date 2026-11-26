import { SubjectModule, UnifiedChapter, UnifiedFormula, UnifiedQuestion, UnifiedPractice } from '@/core/types';
import { ALL_CHAPTERS, ALL_FORMULAS } from './data';
import { EXAM_BANK_QUESTIONS } from './data/examBank';
import { PRACTICE_PROBLEMS } from './data/practiceProblems';
import { MathTopicRenderer } from './TopicRenderer';

export const math1Module: SubjectModule = {
  id: 'math1',
  code: 'ENSH 101',
  title: 'Engineering Mathematics I',
  shortTitle: 'Math I',
  accent: {
    color: 'blue',
    bgLight: 'bg-blue-50',
    bgDark: 'dark:bg-blue-950/40',
    borderLight: 'border-blue-200',
    borderDark: 'dark:border-blue-800',
    textLight: 'text-blue-700',
    textDark: 'dark:text-blue-300',
    gradient: 'from-blue-600 to-indigo-600',
  },
  hours: 60,
  chapters: ALL_CHAPTERS.map((ch): UnifiedChapter => ({
    id: ch.id,
    number: ch.number,
    title: ch.title,
    hours: ch.hours,
    summary: ch.summary,
    raw: ch,
    topics: ch.topics.map((t) => ({
      id: t.id,
      code: t.syllabusCode,
      title: t.title,
      chapterId: ch.id,
      raw: t,
    })),
  })),
  formulas: ALL_FORMULAS.map((f): UnifiedFormula => ({
    id: f.id,
    chapterId: f.chapterId,
    topicId: f.topicId,
    name: f.name,
    latex: f.latex,
    symbols: f.symbolMeanings.join('; '),
    calculates: f.usedFor,
    whenToUse: f.whenToApply,
    examCue: f.howToIdentify,
    miniExample: f.miniExample,
  })),
  questions: EXAM_BANK_QUESTIONS.map((q): UnifiedQuestion => ({
    id: q.id,
    chapterId: q.chapterId,
    topicName: q.topicName,
    source: q.source,
    marks: q.marks,
    priority: q.priority === 'Essential' ? 'Essential' : q.priority === 'High' ? 'High' : 'Medium',
    category: q.category === 'verified-past' ? 'Verified Past Question' : 'Syllabus Important',
    question: q.questionLatex,
    solution: {
      given: q.solution.givenData,
      find: q.solution.requiredResult,
      formula: q.solution.formulaSelected,
      whyFormula: q.solution.whyFormulaFits,
      steps: q.solution.steps,
      finalAnswer: q.solution.finalAnswer,
      examTip: q.solution.examShortcut,
    },
    raw: q,
  })),
  practice: PRACTICE_PROBLEMS.map((p): UnifiedPractice => ({
    id: p.id,
    chapterId: p.chapterId,
    title: p.title,
    difficulty: p.difficulty === 'IOE-Level' ? 'IOE-Level' : p.difficulty === 'Intermediate' ? 'Intermediate' : 'Basic',
    question: p.question,
    hint: p.hint,
    solution: {
      steps: p.steps,
      finalAnswer: p.finalAnswer,
    },
    finalAnswer: p.finalAnswer,
    raw: p,
  })),
  labs: [],
  TopicRenderer: MathTopicRenderer,
};

export default math1Module;
