import fs from 'fs';
import path from 'path';

const root = process.cwd();
const physicsDir = path.join(root, 'src', 'data', 'physics');
const topicsDir = path.join(physicsDir, 'topics');

function seedPhysics() {
  const unitsData = JSON.parse(fs.readFileSync(path.join(physicsDir, 'units.json'), 'utf8'));
  const pastPapersData = JSON.parse(fs.readFileSync(path.join(physicsDir, 'pastPapers.json'), 'utf8'));
  const labsData = JSON.parse(fs.readFileSync(path.join(physicsDir, 'labs.json'), 'utf8'));

  const topicFiles = fs.readdirSync(topicsDir).filter((f) => f.endsWith('.json')).sort();
  const topicsById = {};
  const topics = topicFiles.map((file) => {
    const topic = JSON.parse(fs.readFileSync(path.join(topicsDir, file), 'utf8'));
    const repeatCount = pastPapersData.repeatCountByTopic?.[topic.id] ?? 0;
    const enriched = { ...topic, repeatCount };
    topicsById[topic.id] = enriched;
    return enriched;
  });

  const bundle = {
    generatedAt: new Date().toISOString(),
    subject: unitsData.subject,
    courseCodes: unitsData.courseCodes,
    university: unitsData.university,
    level: unitsData.level,
    totalHours: unitsData.totalHours,
    fullMarks: unitsData.fullMarks,
    passMarks: unitsData.passMarks,
    units: unitsData.units,
    topics,
    mostRepeatedTopics: pastPapersData.mostRepeatedTopics,
    pastPapers: pastPapersData.papers,
    labs: labsData.labs,
  };

  const outPath = path.join(physicsDir, 'seed.json');
  fs.writeFileSync(outPath, JSON.stringify(bundle, null, 2) + '\n', 'utf8');
  console.log(
    `Seeded ${outPath}: ${bundle.units.length} units, ${bundle.topics.length} topics, ` +
    `${bundle.pastPapers.length} past papers (${pastPapersData.totalQuestionEntries} questions), ` +
    `and ${bundle.labs.length} labs.`
  );
}

seedPhysics();
