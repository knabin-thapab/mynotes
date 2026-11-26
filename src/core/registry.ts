import { SemesterInfo, SubjectMeta, SubjectModule } from './types';

export const SEMESTERS: SemesterInfo[] = [
  {
    number: 1,
    title: 'First Semester',
    enabled: true,
    subjects: [
      {
        id: 'math1',
        code: 'ENSH 101',
        title: 'Engineering Mathematics I',
        shortTitle: 'Math I',
        icon: 'Binary',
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
        chapterCount: 5,
        hours: 60,
        load: () => import('@/subjects/math1').then((m) => m.default || m.math1Module),
      },
      {
        id: 'physics1',
        code: 'ENSH 102',
        title: 'Engineering Physics',
        shortTitle: 'Physics',
        icon: 'Atom',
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
        chapterCount: 8,
        hours: 60,
        load: () => import('@/subjects/physics1').then((m) => m.default || m.physics1Module),
      },
      {
        id: 'enex101',
        code: 'ENEX 101',
        title: 'Fundamentals of Electrical & Electronics Engineering',
        shortTitle: 'Electrical & Electronics',
        icon: 'Zap',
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
        chapterCount: 6,
        hours: 60,
        load: () => import('@/subjects/enex101').then((m) => m.default || m.enex101Module),
      },
      {
        id: 'cprog101',
        code: 'ENCT 101',
        title: 'Computer Programming in C',
        shortTitle: 'C Programming',
        icon: 'Terminal',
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
        chapterCount: 10,
        hours: 60,
        load: () => import('@/subjects/cprog101').then((m) => m.default || m.cprog101Module),
      },
    ],
  },
  {
    number: 2,
    title: 'Second Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 3,
    title: 'Third Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 4,
    title: 'Fourth Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 5,
    title: 'Fifth Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 6,
    title: 'Sixth Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 7,
    title: 'Seventh Semester',
    enabled: false,
    subjects: [],
  },
  {
    number: 8,
    title: 'Eighth Semester',
    enabled: false,
    subjects: [],
  },
];

const subjectCache = new Map<string, SubjectModule>();

export function getSemester(number: number): SemesterInfo | undefined {
  return SEMESTERS.find((s) => s.number === number);
}

export function getSubjectMeta(subjectId: string): SubjectMeta | undefined {
  for (const sem of SEMESTERS) {
    const match = sem.subjects.find((s) => s.id === subjectId);
    if (match) return match;
  }
  return undefined;
}

export async function loadSubject(subjectId: string): Promise<SubjectModule | undefined> {
  if (subjectCache.has(subjectId)) {
    return subjectCache.get(subjectId)!;
  }
  const meta = getSubjectMeta(subjectId);
  if (!meta) return undefined;
  const mod = await meta.load();
  subjectCache.set(subjectId, mod);
  return mod;
}
