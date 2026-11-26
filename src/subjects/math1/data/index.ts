import {CHAPTER_1} from './chapter1';
import {CHAPTER_2} from './chapter2';
import {CHAPTER_3} from './chapter3';
import {CHAPTER_4} from './chapter4';
import {CHAPTER_5} from './chapter5';
import {ChapterData, FormulaItem} from '../types/textbook';

export const ALL_CHAPTERS: ChapterData[] = [
  CHAPTER_1,
  CHAPTER_2,
  CHAPTER_3,
  CHAPTER_4,
  CHAPTER_5,
];

export const ALL_FORMULAS: FormulaItem[] = ALL_CHAPTERS.flatMap((ch) =>
  ch.topics.flatMap((t) => t.formulas)
);

export function getChapterById(id: number): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.id === id);
}
