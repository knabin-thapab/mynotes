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

function main() {
  console.log('Validating Engineering Physics (SH 402/SH 102) content pack...\n');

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
      console.log(`units.json OK (8 units, ${totalHours}h total)`);
    }
  }

  if (!fs.existsSync(topicsDir)) {
    fail('topics', 'Missing topics directory');
  } else {
    const files = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.json')).sort();
    console.log(`Found ${files.length} topic JSON file(s):`);
    const ids = new Set();
    for (const file of files) {
      const topic = validateTopicFile(path.join(topicsDir, file));
      if (topic) {
        if (ids.has(topic.id)) {
          fail(file, `Duplicate topic id "${topic.id}"`);
        }
        ids.add(topic.id);
        console.log(`  - ${file} (${topic.id}): ${topic.derivationSteps.length} steps, ${topic.numericalTemplates.length} numericals${topic.verify ? ' [VERIFY]' : ''}`);
      }
    }
  }

  const pastPapersPath = path.join(physicsDir, 'pastPapers.json');
  if (fs.existsSync(pastPapersPath)) {
    try {
      const pp = JSON.parse(fs.readFileSync(pastPapersPath, 'utf8'));
      console.log(`pastPapers.json found (${pp.papers?.length || 0} papers)`);
    } catch (err) {
      fail('pastPapers.json', `Invalid JSON: ${err.message}`);
    }
  } else {
    console.log('pastPapers.json not yet created (pending full pack completion).');
  }

  const labsPath = path.join(physicsDir, 'labs.json');
  if (fs.existsSync(labsPath)) {
    try {
      const labs = JSON.parse(fs.readFileSync(labsPath, 'utf8'));
      console.log(`labs.json found (${labs.labs?.length || 0} labs)`);
    } catch (err) {
      fail('labs.json', `Invalid JSON: ${err.message}`);
    }
  } else {
    console.log('labs.json not yet created (pending full pack completion).');
  }

  console.log(`\nValidation finished: ${errors} error(s), ${warnings} warning(s).`);
  if (errors > 0) {
    process.exit(1);
  }
}

main();
