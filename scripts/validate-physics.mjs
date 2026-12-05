import fs from 'fs';
import path from 'path';
import katex from 'katex';

const root = process.cwd();
const physicsDir = path.join(root, 'src', 'data', 'physics');
const topicsDir = path.join(physicsDir, 'topics');

const VALID_TYPES = new Set([
  'derivation',
  'numerical-method',
  'theory',
  'diagram',
  'comparison',
]);

const FORBIDDEN_PATTERNS = [
  /\bTODO\b/i,
  /\bTBD\b/i,
  /\bFIXME\b/i,
  /\bplaceholder\b/i,
];

let errors = 0;
let warnings = 0;

function fail(context, msg) {
  console.error(`ERROR [${context}]: ${msg}`);
  errors++;
}

function warn(context, msg) {
  console.warn(`WARN  [${context}]: ${msg}`);
  warnings++;
}

function checkNoPlaceholders(context, text) {
  if (typeof text !== 'string') return;
  for (const pat of FORBIDDEN_PATTERNS) {
    if (pat.test(text)) {
      fail(context, `Contains forbidden placeholder text matching ${pat}: "${text.slice(0, 80)}"`);
    }
  }
}

function validateLatex(context, latex) {
  if (typeof latex !== 'string' || latex.trim().length === 0) {
    fail(context, 'LaTeX string is empty or missing');
    return;
  }
  checkNoPlaceholders(context, latex);
  try {
    katex.renderToString(latex, {
      displayMode: true,
      throwOnError: true,
      strict: false,
    });
  } catch (err) {
    fail(context, `KaTeX parse error: ${err.message} | LaTeX: ${latex}`);
  }
}

function validateNonEmptyString(context, val, fieldName) {
  if (typeof val !== 'string' || val.trim().length === 0) {
    fail(context, `Field "${fieldName}" must be a non-empty string`);
    return false;
  }
  checkNoPlaceholders(`${context}.${fieldName}`, val);
  return true;
}

function validateTopicFile(filePath) {
  const fileName = path.basename(filePath);
  let data;
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    fail(fileName, `Invalid JSON: ${err.message}`);
    return null;
  }

  validateNonEmptyString(fileName, data.id, 'id');
  if (typeof data.unit !== 'number' || data.unit < 1 || data.unit > 8) {
    fail(fileName, `"unit" must be a number between 1 and 8`);
  }
  validateNonEmptyString(fileName, data.unitTitle, 'unitTitle');
  validateNonEmptyString(fileName, data.title, 'title');
  if (!VALID_TYPES.has(data.type)) {
    fail(fileName, `"type" must be one of ${[...VALID_TYPES].join(', ')}; got "${data.type}"`);
  }
  if (typeof data.marksWeight !== 'number' || data.marksWeight <= 0) {
    fail(fileName, `"marksWeight" must be a positive number`);
  }
  validateNonEmptyString(fileName, data.frequency, 'frequency');
  validateNonEmptyString(fileName, data.definition, 'definition');
  validateNonEmptyString(fileName, data.diagramSpec, 'diagramSpec');

  if (!Array.isArray(data.derivationSteps) || data.derivationSteps.length === 0) {
    fail(fileName, `"derivationSteps" must be a non-empty array`);
  } else {
    data.derivationSteps.forEach((step, idx) => {
      const ctx = `${fileName}.derivationSteps[${idx}]`;
      if (typeof step.step !== 'number' || step.step !== idx + 1) {
        fail(ctx, `"step" should be ${idx + 1}, got ${step.step}`);
      }
      validateNonEmptyString(ctx, step.title, 'title');
      validateLatex(`${ctx}.latex`, step.latex);
      validateNonEmptyString(ctx, step.explain, 'explain');
    });
  }

  validateLatex(`${fileName}.finalFormula`, data.finalFormula);

  for (const arrField of ['keyPoints', 'commonMistakes', 'relatedQuestions']) {
    if (!Array.isArray(data[arrField]) || data[arrField].length === 0) {
      fail(fileName, `"${arrField}" must be a non-empty array`);
    } else {
      data[arrField].forEach((item, idx) => {
        validateNonEmptyString(`${fileName}.${arrField}[${idx}]`, item, `${arrField}[${idx}]`);
      });
    }
  }

  if (!Array.isArray(data.numericalTemplates)) {
    fail(fileName, `"numericalTemplates" must be an array`);
  } else {
    data.numericalTemplates.forEach((num, idx) => {
      const ctx = `${fileName}.numericalTemplates[${idx}]`;
      validateNonEmptyString(ctx, num.problem, 'problem');
      if (typeof num.given !== 'object' || num.given === null || Array.isArray(num.given)) {
        fail(ctx, `"given" must be a plain object`);
      }
      validateLatex(`${ctx}.formula`, num.formula);
      if (!Array.isArray(num.solution) || num.solution.length === 0) {
        fail(ctx, `"solution" must be a non-empty array`);
      } else {
        num.solution.forEach((s, sIdx) => {
          validateNonEmptyString(`${ctx}.solution[${sIdx}]`, s, `solution[${sIdx}]`);
        });
      }
      validateNonEmptyString(ctx, num.answer, 'answer');
    });
  }

  if (data.verify === true) {
    warn(fileName, `Topic has "verify": true flag`);
  }

  return data;
}

function validateLabs(labsPath, validTopicIds) {
  if (!fs.existsSync(labsPath)) {
    fail('labs.json', 'Missing labs.json');
    return;
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(labsPath, 'utf8'));
  } catch (err) {
    fail('labs.json', `Invalid JSON: ${err.message}`);
    return;
  }

  if (!Array.isArray(data.labs) || data.labs.length < 10) {
    fail('labs.json', `Expected at least 10 labs, got ${data.labs?.length || 0}`);
    return;
  }

  data.labs.forEach((lab, idx) => {
    const ctx = `labs.json.labs[${idx}]`;
    validateNonEmptyString(ctx, lab.id, 'id');
    validateNonEmptyString(ctx, lab.title, 'title');
    if (!validTopicIds.has(lab.topicId)) {
      fail(ctx, `Unknown topicId "${lab.topicId}"`);
    }
    validateNonEmptyString(ctx, lab.aim, 'aim');
    if (!Array.isArray(lab.apparatus) || lab.apparatus.length === 0) {
      fail(ctx, `"apparatus" must be non-empty`);
    }
    validateLatex(`${ctx}.theoryFormula`, lab.theoryFormula);
    if (!Array.isArray(lab.procedure) || lab.procedure.length === 0) {
      fail(ctx, `"procedure" must be non-empty`);
    }
    if (!Array.isArray(lab.observationTableTemplate?.columns) || lab.observationTableTemplate.columns.length === 0) {
      fail(ctx, `"observationTableTemplate.columns" must be non-empty`);
    }
    validateNonEmptyString(ctx, lab.calculation, 'calculation');
    if (!Array.isArray(lab.precautions) || lab.precautions.length === 0) {
      fail(ctx, `"precautions" must be non-empty`);
    }
    if (!Array.isArray(lab.vivaQuestions) || lab.vivaQuestions.length === 0) {
      fail(ctx, `"vivaQuestions" must be non-empty`);
    }
  });
  console.log(`labs.json OK (${data.labs.length} lab experiments validated)`);
}

function validatePastPapers(pastPapersPath, validTopicIds) {
  if (!fs.existsSync(pastPapersPath)) {
    fail('pastPapers.json', 'Missing pastPapers.json');
    return;
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(pastPapersPath, 'utf8'));
  } catch (err) {
    fail('pastPapers.json', `Invalid JSON: ${err.message}`);
    return;
  }

  if (!Array.isArray(data.papers) || data.papers.length === 0) {
    fail('pastPapers.json', '"papers" must be a non-empty array');
    return;
  }

  const computedCounts = {};
  for (const tid of validTopicIds) computedCounts[tid] = 0;

  let totalQuestions = 0;
  data.papers.forEach((paper, pIdx) => {
    const pCtx = `pastPapers.json.papers[${pIdx}]`;
    validateNonEmptyString(pCtx, paper.session, 'session');
    if (!Array.isArray(paper.questions) || paper.questions.length === 0) {
      fail(pCtx, '"questions" must be non-empty');
      return;
    }
    paper.questions.forEach((q, qIdx) => {
      const qCtx = `${pCtx}.questions[${qIdx}]`;
      validateNonEmptyString(qCtx, q.qNo, 'qNo');
      if (typeof q.marks !== 'number' || q.marks <= 0) {
        fail(qCtx, '"marks" must be a positive number');
      }
      if (!validTopicIds.has(q.topicId)) {
        fail(qCtx, `Unknown topicId "${q.topicId}"`);
      } else {
        computedCounts[q.topicId]++;
      }
      validateNonEmptyString(qCtx, q.wording, 'wording');
      totalQuestions++;
    });
  });

  if (typeof data.repeatCountByTopic !== 'object' || data.repeatCountByTopic === null) {
    fail('pastPapers.json', 'Missing repeatCountByTopic');
  } else {
    for (const [tid, count] of Object.entries(computedCounts)) {
      if (data.repeatCountByTopic[tid] !== count) {
        fail('pastPapers.json', `repeatCountByTopic["${tid}"] is ${data.repeatCountByTopic[tid]}, expected ${count}`);
      }
    }
  }

  console.log(`pastPapers.json OK (${data.papers.length} papers, ${totalQuestions} question entries validated)`);
}

function main() {
  console.log('Validating Engineering Physics (SH 402/SH 102) content pack...\n');

  const unitTopicIds = new Set();
  const unitsPath = path.join(physicsDir, 'units.json');
  if (!fs.existsSync(unitsPath)) {
    fail('units.json', 'Missing units.json');
  } else {
    const unitsData = JSON.parse(fs.readFileSync(unitsPath, 'utf8'));
    if (!Array.isArray(unitsData.units) || unitsData.units.length !== 8) {
      fail('units.json', 'Must contain exactly 8 units');
    } else {
      const totalHours = unitsData.units.reduce((sum, u) => sum + (u.hours || 0), 0);
      if (totalHours !== 60) {
        fail('units.json', `Total hours must equal 60, got ${totalHours}`);
      }
      for (const u of unitsData.units) {
        for (const tid of u.topics || []) {
          unitTopicIds.add(tid);
        }
      }
      console.log(`units.json OK (8 units, ${totalHours}h total, ${unitTopicIds.size} indexed topics)`);
    }
  }

  const fileTopicIds = new Set();
  if (!fs.existsSync(topicsDir)) {
    fail('topics', 'Missing topics directory');
  } else {
    const files = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.json')).sort();
    console.log(`Found ${files.length} topic JSON file(s):`);
    for (const file of files) {
      const topic = validateTopicFile(path.join(topicsDir, file));
      if (topic) {
        if (fileTopicIds.has(topic.id)) {
          fail(file, `Duplicate topic id "${topic.id}"`);
        }
        fileTopicIds.add(topic.id);
        if (!unitTopicIds.has(topic.id)) {
          fail(file, `Topic id "${topic.id}" is not listed in units.json`);
        }
        console.log(`  - ${file} (${topic.id}): ${topic.derivationSteps.length} steps, ${topic.numericalTemplates.length} numericals${topic.verify ? ' [VERIFY]' : ''}`);
      }
    }
    for (const tid of unitTopicIds) {
      if (!fileTopicIds.has(tid)) {
        fail('units.json', `Topic id "${tid}" in units.json has no matching file in topics/`);
      }
    }
  }

  validatePastPapers(path.join(physicsDir, 'pastPapers.json'), fileTopicIds);
  validateLabs(path.join(physicsDir, 'labs.json'), fileTopicIds);

  console.log(`\nValidation finished: ${errors} error(s), ${warnings} warning(s).`);
  if (errors > 0) {
    process.exit(1);
  }
}

main();
