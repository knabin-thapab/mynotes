import { PracticalLabItem, TextbookChapter } from '../types/textbook';
import { chapter1 } from './chapters/chapter1';
import { chapter2 } from './chapters/chapter2';
import { chapter3 } from './chapters/chapter3';
import { chapter4 } from './chapters/chapter4';
import { chapter5 } from './chapters/chapter5';
import { chapter6 } from './chapters/chapter6';
import { chapter7 } from './chapters/chapter7';
import { chapter8 } from './chapters/chapter8';
import { chapter9 } from './chapters/chapter9';
import { chapter10 } from './chapters/chapter10';

export const TEXTBOOK_META = {
  subjectTitle: 'Computer Programming',
  subtitle: 'IOE Computer Engineering – First Semester Exam Preparation Book',
  courseCode: 'ENCT 101',
  university: 'Tribhuvan University · Institute of Engineering (IOE)',
  yearPart: 'Year I, Part I',
  lectureHours: 45,
  tutorialHours: 15,
  practicalHours: 45,
  references: [
    'Lafore, R. (1993). The Waite Group’s C Programming Using Turbo C++ (1st ed.). SAMS Publishing.',
    'Balagurusamy, E. (2019). Programming in ANSI C (8th ed.). McGraw Hill Education.',
    'Gottfried, B. S. (2010). Programming with C (3rd ed.). McGraw Hill Education.',
  ],
};

export const PRACTICAL_LABS: PracticalLabItem[] = [
  { labNumber: 1, title: 'Introduction and demonstrations of projects written in C', description: 'IDE setup, compilation steps, and basic C program structure.' },
  { labNumber: 2, title: 'Formatted and unformatted Input/output in C', description: 'Using printf(), scanf(), getchar(), putchar(), fgets(), and puts().' },
  { labNumber: 3, title: 'Branching in control structure', description: 'Programs using if, if-else, nested if-else, else-if ladder, and switch-case.' },
  { labNumber: 4, title: 'Looping in control structure', description: 'Series, prime/Armstrong/palindrome numbers, and nested loop patterns.' },
  { labNumber: 5, title: 'Array in C', description: '1D sorting/searching and 2D matrix addition, transpose, and multiplication.' },
  { labNumber: 6, title: 'String in C', description: 'Palindrome check, string reversal, vowel/digit counting, and <string.h> functions.' },
  { labNumber: 7, title: 'Pointers in C', description: 'Pointer dereferencing, pointer arithmetic, and pointer-array access.' },
  { labNumber: 8, title: 'User defined functions in C', description: 'Modular functions, recursion (factorial, Fibonacci, GCD), and call by value/reference.' },
  { labNumber: 9, title: 'Structure in C', description: 'Records using array of structures, nested structures, and passing structures to functions.' },
  { labNumber: 10, title: 'File handling in C', description: 'Text and binary file read/write using fprintf/fscanf and fwrite/fread.' },
  { labNumber: 11, title: 'Group project on C (maximum 4 students in a group)', description: 'End-of-semester console project in C.' },
];

export const TEXTBOOK_CHAPTERS: TextbookChapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
];

export interface SearchHit {
  chapterNumber: number;
  chapterId: string;
  chapterTitle: string;
  topicId?: string;
  topicCode?: string;
  topicTitle?: string;
  matchSource: string;
  snippet: string;
}

function buildSnippet(text: string, query: string): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 120).trim() + (text.length > 120 ? '...' : '');
  const start = Math.max(0, idx - 35);
  const end = Math.min(text.length, idx + query.length + 85);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < text.length ? '...' : '';
  return prefix + text.slice(start, end).replace(/\s+/g, ' ').trim() + suffix;
}

export function searchTextbook(rawQuery: string): SearchHit[] {
  const query = rawQuery.trim().toLowerCase();
  if (query.length < 2) return [];

  const hits: SearchHit[] = [];

  for (const ch of TEXTBOOK_CHAPTERS) {
    if (
      ch.title.toLowerCase().includes(query) ||
      ch.summary.toLowerCase().includes(query) ||
      ch.pastPaperStats.repeatedTopics.some((t) => t.toLowerCase().includes(query)) ||
      `chapter ${ch.number}`.includes(query)
    ) {
      hits.push({
        chapterNumber: ch.number,
        chapterId: ch.id,
        chapterTitle: ch.title,
        matchSource: 'Chapter Overview',
        snippet: buildSnippet(ch.summary, query),
      });
    }

    for (const topic of ch.topics) {
      const titleMatch =
        topic.title.toLowerCase().includes(query) ||
        topic.code.toLowerCase().includes(query);
      const defMatch = (topic.definition || '').toLowerCase().includes(query);
      const expMatch = (topic.explanation || '').toLowerCase().includes(query);
      const codeMatch = (topic.codeExamples || []).some(
        (ex) =>
          ex.question.toLowerCase().includes(query) ||
          ex.program.toLowerCase().includes(query) ||
          (ex.algorithm || '').toLowerCase().includes(query),
      );

      if (titleMatch || defMatch || expMatch || codeMatch) {
        let matchSource = 'Topic Title';
        let rawText = topic.definition || topic.explanation || topic.title;

        if (titleMatch) {
          matchSource = 'Topic Title';
          rawText = topic.definition || topic.explanation || topic.title;
        } else if (defMatch && topic.definition) {
          matchSource = 'Definition';
          rawText = topic.definition;
        } else if (expMatch && topic.explanation) {
          matchSource = 'Explanation';
          rawText = topic.explanation;
        } else if (codeMatch && topic.codeExamples) {
          matchSource = 'C Program';
          const matchedEx = topic.codeExamples.find(
            (ex) =>
              ex.question.toLowerCase().includes(query) ||
              ex.program.toLowerCase().includes(query) ||
              (ex.algorithm || '').toLowerCase().includes(query),
          );
          rawText = matchedEx ? matchedEx.question : rawText;
        }

        hits.push({
          chapterNumber: ch.number,
          chapterId: ch.id,
          chapterTitle: ch.title,
          topicId: topic.id,
          topicCode: topic.code,
          topicTitle: topic.title,
          matchSource,
          snippet: buildSnippet(rawText, query),
        });
      }
    }

    for (const q of ch.questions) {
      const sol = q.programmingSolution;
      const fl = q.flowchartLesson;
      const solText = sol
        ? `${sol.concept} ${sol.algorithm || ''} ${sol.program} ${sol.explanation} ${sol.examTip}`
        : '';
      const flText = fl
        ? `${fl.whatIsAsked} ${fl.logicSteps.join(' ')} ${fl.program} ${fl.executionWalkthrough.join(' ')}`
        : '';
      const sessionsText = q.verifiedSource
        ? `${q.verifiedSource.curriculum} ${q.verifiedSource.sessions.join(' ')} ${q.verifiedSource.appearancesSummary}`
        : '';

      const qMatch = q.question.toLowerCase().includes(query);
      const aMatch = (q.answerMarkdown || '').toLowerCase().includes(query);
      const sMatch = solText.toLowerCase().includes(query);
      const fMatch = flText.toLowerCase().includes(query);
      const vMatch = sessionsText.toLowerCase().includes(query);

      if (qMatch || aMatch || sMatch || fMatch || vMatch) {
        const sourceText = qMatch
          ? q.question
          : vMatch
            ? sessionsText
            : fMatch
              ? flText
              : sMatch
                ? solText
                : q.answerMarkdown || q.question;

        hits.push({
          chapterNumber: ch.number,
          chapterId: ch.id,
          chapterTitle: ch.title,
          topicId: 'ioe-questions',
          topicCode: `Ch.${ch.number} Q&A`,
          topicTitle: q.question.slice(0, 75) + (q.question.length > 75 ? '...' : ''),
          matchSource: q.tier,
          snippet: buildSnippet(sourceText, query),
        });
      }
    }
  }

  return hits.slice(0, 35);
}
