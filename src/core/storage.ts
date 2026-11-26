import { UnifiedFormula, UnifiedQuestion } from './types';

const STORAGE_KEYS = {
  THEME: 'ioe_theme',
  FONT_SIZE: 'ioe_font_size',
  COMPLETED_TOPICS: 'ioe_completed_topics',
  BOOKMARKED_FORMULAS: 'ioe_bookmarked_formulas',
  BOOKMARKED_QUESTIONS: 'ioe_bookmarked_questions',
  BOOKMARKED_TOPICS: 'ioe_bookmarked_topics',
  LAST_READ: 'ioe_last_read',
  EXAM_MODE: 'ioe_exam_mode_prefix',
};

export type FontSize = 'sm' | 'md' | 'lg' | 'xl';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface LastReadItem {
  subjectId: string;
  subjectTitle: string;
  chapterId: string | number;
  chapterTitle: string;
  topicId: string;
  topicTitle: string;
  timestamp: number;
}

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

/* -------------------------------- Theme -------------------------------- */

export function getStoredTheme(): ThemeMode {
  try {
    return (localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode) || 'system';
  } catch {
    return 'system';
  }
}

export function setStoredTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'light') {
      root.classList.remove('dark');
    } else {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (systemDark) root.classList.add('dark');
      else root.classList.remove('dark');
    }
  } catch {}
}

/* ------------------------------ Font Size ------------------------------ */

export function getStoredFontSize(): FontSize {
  try {
    return (localStorage.getItem(STORAGE_KEYS.FONT_SIZE) as FontSize) || 'md';
  } catch {
    return 'md';
  }
}

export function setStoredFontSize(size: FontSize): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);
    const root = document.documentElement;
    root.classList.remove('font-size-sm', 'font-size-md', 'font-size-lg', 'font-size-xl');
    root.classList.add(`font-size-${size}`);
  } catch {}
}

/* ------------------------- Completed Topics ---------------------------- */

export function getCompletedTopics(): string[] {
  return safeGet<string[]>(STORAGE_KEYS.COMPLETED_TOPICS, []);
}

export function isTopicCompleted(topicId: string): boolean {
  const list = getCompletedTopics();
  return list.includes(topicId);
}

export function toggleTopicCompleted(topicId: string): boolean {
  const list = getCompletedTopics();
  const exists = list.includes(topicId);
  const updated = exists ? list.filter((id) => id !== topicId) : [...list, topicId];
  safeSet(STORAGE_KEYS.COMPLETED_TOPICS, updated);
  return !exists;
}

/* ------------------------------ Bookmarks ------------------------------ */

export function getBookmarkedFormulas(): UnifiedFormula[] {
  return safeGet<UnifiedFormula[]>(STORAGE_KEYS.BOOKMARKED_FORMULAS, []);
}

export function isFormulaBookmarked(id: string): boolean {
  return getBookmarkedFormulas().some((f) => f.id === id);
}

export function toggleFormulaBookmark(formula: UnifiedFormula): boolean {
  const list = getBookmarkedFormulas();
  const exists = list.some((f) => f.id === formula.id);
  const updated = exists ? list.filter((f) => f.id !== formula.id) : [...list, formula];
  safeSet(STORAGE_KEYS.BOOKMARKED_FORMULAS, updated);
  return !exists;
}

export function getBookmarkedQuestions(): UnifiedQuestion[] {
  return safeGet<UnifiedQuestion[]>(STORAGE_KEYS.BOOKMARKED_QUESTIONS, []);
}

export function isQuestionBookmarked(id: string): boolean {
  return getBookmarkedQuestions().some((q) => q.id === id);
}

export function toggleQuestionBookmark(question: UnifiedQuestion): boolean {
  const list = getBookmarkedQuestions();
  const exists = list.some((q) => q.id === question.id);
  const updated = exists ? list.filter((q) => q.id !== question.id) : [...list, question];
  safeSet(STORAGE_KEYS.BOOKMARKED_QUESTIONS, updated);
  return !exists;
}

/* --------------------------- Last Read History ------------------------- */

export function getLastRead(): LastReadItem | null {
  return safeGet<LastReadItem | null>(STORAGE_KEYS.LAST_READ, null);
}

export function setLastRead(item: Omit<LastReadItem, 'timestamp'>): void {
  safeSet(STORAGE_KEYS.LAST_READ, { ...item, timestamp: Date.now() });
}

/* ------------------------------ Exam Mode ------------------------------ */

export function isExamModeEnabled(subjectId: string): boolean {
  try {
    return localStorage.getItem(`${STORAGE_KEYS.EXAM_MODE}_${subjectId}`) === 'true';
  } catch {
    return false;
  }
}

export function toggleExamMode(subjectId: string): boolean {
  try {
    const key = `${STORAGE_KEYS.EXAM_MODE}_${subjectId}`;
    const next = localStorage.getItem(key) !== 'true';
    localStorage.setItem(key, String(next));
    return next;
  } catch {
    return false;
  }
}
