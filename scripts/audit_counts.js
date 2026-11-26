import path from 'path';
import { pathToFileURL } from 'url';

const root = process.cwd();

async function importPath(relPath) {
  const abs = path.join(root, relPath);
  return import(pathToFileURL(abs).href);
}

async function run() {
  console.log('=== AUDITING SOURCES ===');

  // 1. Math
  const mathData = await importPath('_sources/math/src/data/index.ts');
  const mathChapters = mathData.ALL_CHAPTERS;
  const mathTopicsCount = mathChapters.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const mathFormulasCount = mathChapters.reduce((acc, ch) => acc + ch.topics.reduce((fAcc, t) => fAcc + (t.formulas?.length || 0), 0), 0);
  const mathPractice = (await importPath('_sources/math/src/data/practiceProblems.ts')).PRACTICE_PROBLEMS;
  const mathExamBank = (await importPath('_sources/math/src/data/examBank.ts')).EXAM_BANK_QUESTIONS;

  console.log('MATH I (ENSH 101):');
  console.log(`- Chapters: ${mathChapters.length}`);
  console.log(`- Topics: ${mathTopicsCount}`);
  console.log(`- Formulas: ${mathFormulasCount}`);
  console.log(`- Practice Problems: ${mathPractice.length}`);
  console.log(`- Exam Bank Questions: ${mathExamBank.length}`);

  // 2. Physics
  const physicsChapters = (await importPath('_sources/physics/src/data/chapters/index.ts')).CHAPTERS;
  const physicsTopicsCount = physicsChapters.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const physicsDerivationsCount = physicsChapters.reduce((acc, ch) => acc + (ch.derivations?.length || 0), 0);
  const physicsNumericalsCount = physicsChapters.reduce((acc, ch) => acc + (ch.numericals?.length || 0), 0);
  const physicsTheoryCount = physicsChapters.reduce((acc, ch) => acc + (ch.theoryQuestions?.length || 0), 0);
  const physicsFormulaBook = (await importPath('_sources/physics/src/data/formulaBook.ts')).FORMULA_BOOK;
  const physicsPastQuestions = (await importPath('_sources/physics/src/data/pastQuestions.ts')).QUESTION_BANK;
  const physicsPracticals = (await importPath('_sources/physics/src/data/practicals.ts')).PRACTICALS;

  console.log('\nPHYSICS (ENSH 102):');
  console.log(`- Chapters: ${physicsChapters.length}`);
  console.log(`- Topics: ${physicsTopicsCount}`);
  console.log(`- Formula Book Entries: ${physicsFormulaBook.length}`);
  console.log(`- Chapter Derivations: ${physicsDerivationsCount}`);
  console.log(`- Chapter Numericals: ${physicsNumericalsCount}`);
  console.log(`- Chapter Theory Questions: ${physicsTheoryCount}`);
  console.log(`- Past Questions: ${physicsPastQuestions.length}`);
  console.log(`- Practicals: ${physicsPracticals.length}`);

  // 3. ENEX
  const enexChapters = (await importPath('_sources/enex/src/data/chapters.ts')).ALL_CHAPTERS;
  const enexTopicsCount = enexChapters.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const enexFormulas = (await importPath('_sources/enex/src/data/formulas.ts')).FORMULA_BOOK;
  const enexExams = (await importPath('_sources/enex/src/data/exams.ts')).EXAM_QUESTION_BANK;
  const enexPractice = (await importPath('_sources/enex/src/data/practice.ts')).PRACTICE_QUESTIONS;
  const enexLabs = (await importPath('_sources/enex/src/data/labs.ts')).LAB_EXPERIMENTS;

  console.log('\nENEX 101:');
  console.log(`- Chapters: ${enexChapters.length}`);
  console.log(`- Topics: ${enexTopicsCount}`);
  console.log(`- Formula Book Entries: ${enexFormulas.length}`);
  console.log(`- Exam Questions: ${enexExams.length}`);
  console.log(`- Practice Questions: ${enexPractice.length}`);
  console.log(`- Labs: ${enexLabs.length}`);

  // 4. C Programming
  const cprogTextbook = (await importPath('_sources/cprog/src/data/textbook.ts'));
  const cprogChapters = cprogTextbook.TEXTBOOK_CHAPTERS;
  const cprogTopicsCount = cprogChapters.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const cprogQuestionsCount = cprogChapters.reduce((acc, ch) => acc + (ch.questions?.length || 0), 0);
  const cprogCodeExamplesCount = cprogChapters.reduce((acc, ch) => acc + ch.topics.reduce((cAcc, t) => cAcc + (t.codeExamples?.length || 0), 0), 0);
  const cprogExamAnalysis = (await importPath('_sources/cprog/src/data/examAnalysis.ts'));
  const cprogLabs = cprogTextbook.PRACTICAL_LABS;

  console.log('\nC PROGRAMMING (ENCT 101):');
  console.log(`- Chapters: ${cprogChapters.length}`);
  console.log(`- Topics: ${cprogTopicsCount}`);
  console.log(`- Code Examples: ${cprogCodeExamplesCount}`);
  console.log(`- Chapter Questions: ${cprogQuestionsCount}`);
  console.log(`- Practical Labs: ${cprogLabs?.length || 0}`);
}

run().catch(console.error);
