import { SubjectModule, UnifiedChapter, UnifiedQuestion, UnifiedLab } from '@/core/types';
import { TEXTBOOK_CHAPTERS, PRACTICAL_LABS } from './data/textbook';
import { CprogTopicRenderer } from './TopicRenderer';
import { FinalRevisionPage } from './components/FinalRevisionPage';

export const cprog101Module: SubjectModule = {
  id: 'cprog101',
  code: 'ENCT 101',
  title: 'Computer Programming in C',
  shortTitle: 'C Programming',
  accent: {
    color: 'indigo',
    bgLight: 'bg-indigo-50',
    bgDark: 'dark:bg-indigo-950/40',
    borderLight: 'border-indigo-200',
    borderDark: 'dark:border-indigo-800',
    textLight: 'text-indigo-700',
    textDark: 'dark:text-indigo-300',
    gradient: 'from-indigo-600 to-violet-600',
  },
  hours: 60,
  chapters: TEXTBOOK_CHAPTERS.map((ch): UnifiedChapter => ({
    id: ch.id,
    number: ch.number,
    title: ch.title,
    hours: ch.hours,
    summary: ch.summary,
    priorityNote: ch.priorityRationale,
    raw: ch,
    topics: ch.topics.map((t) => ({
      id: t.id,
      code: t.code,
      title: t.title,
      chapterId: ch.id,
      raw: t,
    })),
  })),
  formulas: [],
  questions: TEXTBOOK_CHAPTERS.flatMap((ch) =>
    ch.questions.map((q): UnifiedQuestion => ({
      id: q.id,
      chapterId: ch.id,
      chapterTitle: ch.title,
      topicName: q.chapterTopic,
      source: q.verifiedSource?.sessions?.join(', ') || q.tier,
      marks: q.marks,
      priority: q.priority === 'Very High' ? 'Very High' : q.priority === 'High' ? 'High' : q.priority === 'Medium' ? 'Medium' : 'Low',
      category: q.category,
      question: q.question,
      questionType: q.programmingSolution ? 'Programming' : 'Theory',
      solution: {
        rawMarkdown: q.answerMarkdown,
        codeProgram: q.programmingSolution?.program,
        codeOutput: q.programmingSolution?.output,
        whyFormula: q.programmingSolution?.explanation,
        examTip: q.importanceReason || q.programmingSolution?.examTip,
        flowchartId: q.flowchartId,
      },
      raw: q,
    }))
  ),
  practice: [],
  labs: PRACTICAL_LABS.map((l): UnifiedLab => ({
    id: l.labNumber,
    number: l.labNumber,
    title: l.title,
    aim: l.description,
    raw: l,
  })),
  revision: {
    type: 'cprog-final',
    Component: FinalRevisionPage,
  },
  TopicRenderer: CprogTopicRenderer,
};

export default cprog101Module;
