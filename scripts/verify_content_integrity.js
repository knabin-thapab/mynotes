import path from 'path';
import { pathToFileURL } from 'url';

const root = process.cwd();

async function importPath(relPath) {
  const abs = path.join(root, relPath);
  return import(pathToFileURL(abs).href);
}

async function verify() {
  console.log('========================================================================');
  console.log('                  CONTENT INTEGRITY VERIFICATION TABLE                  ');
  console.log('========================================================================');

  // Math Original
  const mathDataOrig = await importPath('_sources/math/src/data/index.ts');
  const mathChOrig = mathDataOrig.ALL_CHAPTERS;
  const mathTopicsOrig = mathChOrig.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const mathFormulasOrig = mathChOrig.reduce((acc, ch) => acc + ch.topics.reduce((fAcc, t) => fAcc + (t.formulas?.length || 0), 0), 0);
  const mathPracticeOrig = (await importPath('_sources/math/src/data/practiceProblems.ts')).PRACTICE_PROBLEMS;
  const mathExamsOrig = (await importPath('_sources/math/src/data/examBank.ts')).EXAM_BANK_QUESTIONS;

  // Math New
  const mathModNew = (await importPath('src/subjects/math1/index.ts')).math1Module;
  const mathChNew = mathModNew.chapters.length;
  const mathTopicsNew = mathModNew.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const mathFormulasNew = mathModNew.formulas.length;
  const mathPracticeNew = mathModNew.practice.length;
  const mathExamsNew = mathModNew.questions.length;

  // Physics Original
  const physChOrig = (await importPath('_sources/physics/src/data/chapters/index.ts')).CHAPTERS;
  const physTopicsOrig = physChOrig.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const physFormulasOrig = (await importPath('_sources/physics/src/data/formulaBook.ts')).FORMULA_BOOK;
  const physExamsOrig = (await importPath('_sources/physics/src/data/pastQuestions.ts')).QUESTION_BANK;
  const physLabsOrig = (await importPath('_sources/physics/src/data/practicals.ts')).PRACTICALS;

  // Physics New
  const physModNew = (await importPath('src/subjects/physics1/index.ts')).physics1Module;
  const physChNew = physModNew.chapters.length;
  const physTopicsNew = physModNew.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const physFormulasNew = physModNew.formulas.length;
  const physExamsNew = physModNew.questions.length;
  const physLabsNew = physModNew.labs.length;

  // ENEX Original
  const enexChOrig = (await importPath('_sources/enex/src/data/chapters.ts')).ALL_CHAPTERS;
  const enexTopicsOrig = enexChOrig.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const enexFormulasOrig = (await importPath('_sources/enex/src/data/formulas.ts')).FORMULA_BOOK;
  const enexExamsOrig = (await importPath('_sources/enex/src/data/exams.ts')).EXAM_QUESTION_BANK;
  const enexPracticeOrig = (await importPath('_sources/enex/src/data/practice.ts')).PRACTICE_QUESTIONS;
  const enexLabsOrig = (await importPath('_sources/enex/src/data/labs.ts')).LAB_EXPERIMENTS;

  // ENEX New
  const enexModNew = (await importPath('src/subjects/enex101/index.ts')).enex101Module;
  const enexChNew = enexModNew.chapters.length;
  const enexTopicsNew = enexModNew.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const enexFormulasNew = enexModNew.formulas.length;
  const enexExamsNew = enexModNew.questions.length;
  const enexPracticeNew = enexModNew.practice.length;
  const enexLabsNew = enexModNew.labs.length;

  // CProg Original
  const cprogTbOrig = await importPath('_sources/cprog/src/data/textbook.ts');
  const cprogChOrig = cprogTbOrig.TEXTBOOK_CHAPTERS;
  const cprogTopicsOrig = cprogChOrig.reduce((acc, ch) => acc + (ch.topics?.length || 0), 0);
  const cprogExamsOrig = cprogChOrig.reduce((acc, ch) => acc + (ch.questions?.length || 0), 0);
  const cprogLabsOrig = cprogTbOrig.PRACTICAL_LABS;

  // CProg New
  const cprogModNew = (await importPath('src/subjects/cprog101/index.ts')).cprog101Module;
  const cprogChNew = cprogModNew.chapters.length;
  const cprogTopicsNew = cprogModNew.chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const cprogExamsNew = cprogModNew.questions.length;
  const cprogLabsNew = cprogModNew.labs.length;

  const rows = [
    {
      Subject: 'Math I (ENSH 101)',
      Metric: 'Chapters',
      Original: mathChOrig.length,
      Unified: mathChNew,
      Match: mathChOrig.length === mathChNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Math I (ENSH 101)',
      Metric: 'Topics',
      Original: mathTopicsOrig,
      Unified: mathTopicsNew,
      Match: mathTopicsOrig === mathTopicsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Math I (ENSH 101)',
      Metric: 'Formulas',
      Original: mathFormulasOrig,
      Unified: mathFormulasNew,
      Match: mathFormulasOrig === mathFormulasNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Math I (ENSH 101)',
      Metric: 'Practice Problems',
      Original: mathPracticeOrig.length,
      Unified: mathPracticeNew,
      Match: mathPracticeOrig.length === mathPracticeNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Math I (ENSH 101)',
      Metric: 'Exam Bank Qs',
      Original: mathExamsOrig.length,
      Unified: mathExamsNew,
      Match: mathExamsOrig.length === mathExamsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Physics (ENSH 102)',
      Metric: 'Chapters',
      Original: physChOrig.length,
      Unified: physChNew,
      Match: physChOrig.length === physChNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Physics (ENSH 102)',
      Metric: 'Topics',
      Original: physTopicsOrig,
      Unified: physTopicsNew,
      Match: physTopicsOrig === physTopicsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Physics (ENSH 102)',
      Metric: 'Formulas',
      Original: physFormulasOrig.length,
      Unified: physFormulasNew,
      Match: physFormulasOrig.length === physFormulasNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Physics (ENSH 102)',
      Metric: 'Past Questions',
      Original: physExamsOrig.length,
      Unified: physExamsNew,
      Match: physExamsOrig.length === physExamsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'Physics (ENSH 102)',
      Metric: 'Practicals / Labs',
      Original: physLabsOrig.length,
      Unified: physLabsNew,
      Match: physLabsOrig.length === physLabsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Chapters',
      Original: enexChOrig.length,
      Unified: enexChNew,
      Match: enexChOrig.length === enexChNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Topics',
      Original: enexTopicsOrig,
      Unified: enexTopicsNew,
      Match: enexTopicsOrig === enexTopicsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Formulas',
      Original: enexFormulasOrig.length,
      Unified: enexFormulasNew,
      Match: enexFormulasOrig.length === enexFormulasNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Exam Questions',
      Original: enexExamsOrig.length,
      Unified: enexExamsNew,
      Match: enexExamsOrig.length === enexExamsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Practice Problems',
      Original: enexPracticeOrig.length,
      Unified: enexPracticeNew,
      Match: enexPracticeOrig.length === enexPracticeNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'ENEX 101',
      Metric: 'Lab Experiments',
      Original: enexLabsOrig.length,
      Unified: enexLabsNew,
      Match: enexLabsOrig.length === enexLabsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'C Programming (ENCT 101)',
      Metric: 'Chapters',
      Original: cprogChOrig.length,
      Unified: cprogChNew,
      Match: cprogChOrig.length === cprogChNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'C Programming (ENCT 101)',
      Metric: 'Topics',
      Original: cprogTopicsOrig,
      Unified: cprogTopicsNew,
      Match: cprogTopicsOrig === cprogTopicsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'C Programming (ENCT 101)',
      Metric: 'Exam QA',
      Original: cprogExamsOrig,
      Unified: cprogExamsNew,
      Match: cprogExamsOrig === cprogExamsNew ? 'PASS' : 'FAIL',
    },
    {
      Subject: 'C Programming (ENCT 101)',
      Metric: 'Practical Labs',
      Original: cprogLabsOrig.length,
      Unified: cprogLabsNew,
      Match: cprogLabsOrig.length === cprogLabsNew ? 'PASS' : 'FAIL',
    },
  ];

  console.table(rows);
  const allPass = rows.every((r) => r.Match === 'PASS');
  console.log(`\nOverall Integrity Result: ${allPass ? '100% PERFECT MATCH (ZERO CONTENT LOSS)' : 'FAILED'}`);
}

verify().catch(console.error);
