import { SEMESTERS, loadSubject } from './registry';

export interface SearchResultItem {
  id: string;
  type: 'topic' | 'formula' | 'question';
  title: string;
  subtitle?: string;
  subjectId: string;
  subjectTitle: string;
  subjectCode: string;
  chapterId: string | number;
  chapterNumber?: number;
  topicId?: string;
  url: string;
  snippet?: string;
  score: number;
}

export interface GroupedSearchResults {
  subjectId: string;
  subjectTitle: string;
  subjectCode: string;
  items: SearchResultItem[];
}

interface IndexEntry {
  item: SearchResultItem;
  tokens: string[];
}

let searchIndex: IndexEntry[] | null = null;
let isIndexing = false;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s\$\+\-\*\/\\]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

export async function buildSearchIndex(): Promise<void> {
  if (searchIndex || isIndexing) return;
  isIndexing = true;

  const entries: IndexEntry[] = [];
  const sem1 = SEMESTERS[0];

  for (const meta of sem1.subjects) {
    try {
      const mod = await loadSubject(meta.id);
      if (!mod) continue;

      // Index Chapters & Topics
      for (const ch of mod.chapters) {
        for (const t of ch.topics) {
          const text = `${t.title} ${t.code || ''} ${t.summary || ''} ${ch.title}`;
          entries.push({
            item: {
              id: `topic-${meta.id}-${ch.id}-${t.id}`,
              type: 'topic',
              title: t.title,
              subtitle: `${meta.shortTitle} • Ch ${ch.number}${t.code ? ` • Sec ${t.code}` : ''}`,
              subjectId: meta.id,
              subjectTitle: meta.title,
              subjectCode: meta.code,
              chapterId: ch.id,
              chapterNumber: ch.number,
              topicId: t.id,
              url: `/sem/1/${meta.id}/ch/${ch.id}/topic/${t.id}`,
              snippet: t.summary || `Chapter ${ch.number}: ${ch.title}`,
              score: 0,
            },
            tokens: tokenize(text),
          });
        }
      }

      // Index Formulas
      for (const f of mod.formulas) {
        const text = `${f.name} ${f.latex} ${typeof f.symbols === 'string' ? f.symbols : ''} ${f.calculates || ''} ${f.whenToUse || ''} ${f.examCue || ''}`;
        entries.push({
          item: {
            id: `formula-${meta.id}-${f.id}`,
            type: 'formula',
            title: f.name,
            subtitle: `${meta.shortTitle} • Formula Book`,
            subjectId: meta.id,
            subjectTitle: meta.title,
            subjectCode: meta.code,
            chapterId: f.chapterId || 1,
            url: `/sem/1/${meta.id}?tab=formulas#${f.id}`,
            snippet: f.calculates || f.whenToUse || f.latex,
            score: 0,
          },
          tokens: tokenize(text),
        });
      }

      // Index Questions
      for (const q of mod.questions) {
        const text = `${q.question} ${q.source || ''} ${q.category || ''} ${q.topicName || ''}`;
        entries.push({
          item: {
            id: `question-${meta.id}-${q.id}`,
            type: 'question',
            title: q.question.slice(0, 90) + (q.question.length > 90 ? '...' : ''),
            subtitle: `${meta.shortTitle} • ${q.source}${q.marks ? ` • ${q.marks}` : ''}`,
            subjectId: meta.id,
            subjectTitle: meta.title,
            subjectCode: meta.code,
            chapterId: q.chapterId || 1,
            url: `/sem/1/${meta.id}?tab=questions#${q.id}`,
            snippet: q.source,
            score: 0,
          },
          tokens: tokenize(text),
        });
      }
    } catch (e) {
      console.error(`Failed indexing subject ${meta.id}:`, e);
    }
  }

  searchIndex = entries;
  isIndexing = false;
}

export async function searchContent(query: string): Promise<GroupedSearchResults[]> {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  if (!searchIndex) {
    await buildSearchIndex();
  }
  if (!searchIndex) return [];

  const queryTerms = tokenize(cleanQuery);
  if (queryTerms.length === 0) return [];

  const matched: SearchResultItem[] = [];

  for (const entry of searchIndex) {
    let score = 0;
    const titleLower = entry.item.title.toLowerCase();

    // Exact title match gets highest score
    if (titleLower.includes(cleanQuery)) {
      score += 50;
    }

    // Term matches
    for (const term of queryTerms) {
      if (titleLower.includes(term)) {
        score += 20;
      }
      for (const tok of entry.tokens) {
        if (tok === term) {
          score += 10;
        } else if (tok.startsWith(term)) {
          score += 5;
        }
      }
    }

    if (score > 0) {
      matched.push({ ...entry.item, score });
    }
  }

  // Sort by score descending
  matched.sort((a, b) => b.score - a.score);

  // Group by subject
  const groupMap = new Map<string, GroupedSearchResults>();

  for (const item of matched.slice(0, 30)) {
    if (!groupMap.has(item.subjectId)) {
      groupMap.set(item.subjectId, {
        subjectId: item.subjectId,
        subjectTitle: item.subjectTitle,
        subjectCode: item.subjectCode,
        items: [],
      });
    }
    groupMap.get(item.subjectId)!.items.push(item);
  }

  return Array.from(groupMap.values());
}
