import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '@/config/site';

export type PostEntry = CollectionEntry<'posts'>;

export interface PostMeta {
  entry: PostEntry;
  slug: string;
  wordCount: number;
  readingTime: number;
  excerpt: string;
}

/**
 * Strip markdown syntax to calculate accurate CJK + English word count and excerpt.
 */
export function stripMarkdown(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>-]/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]+\$/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function countWords(raw: string): number {
  const clean = stripMarkdown(raw);
  const cjkChars = (clean.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const latinWords = clean
    .replace(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, ' ')
    .split(/\s+/)
    .filter((token) => /[a-zA-Z0-9]/.test(token)).length;
  return cjkChars + latinWords;
}

export function estimateReadingTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 320));
}

export function buildExcerpt(entry: PostEntry, maxLength = 128): string {
  if (entry.data.description?.trim()) {
    return entry.data.description.trim();
  }
  const plain = stripMarkdown(entry.body || '');
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trim()}…`;
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  const sorted = entries.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return sorted.map((entry) => {
    const wordCount = countWords(entry.body || '');
    return {
      entry,
      slug: entry.id.replace(/\.(md|mdx)$/, ''),
      wordCount,
      readingTime: estimateReadingTime(wordCount),
      excerpt: buildExcerpt(entry),
    };
  });
}

export function getTagStats(posts: PostMeta[]) {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.entry.data.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function getCategoryStats(posts: PostMeta[]) {
  const map = new Map<string, number>();
  for (const post of posts) {
    const cat = post.entry.data.category || '随笔';
    map.set(cat, (map.get(cat) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function groupPostsByYear(posts: PostMeta[]) {
  const map = new Map<number, PostMeta[]>();
  for (const post of posts) {
    const year = post.entry.data.pubDate.getFullYear();
    const list = map.get(year) || [];
    list.push(post);
    map.set(year, list);
  }
  return Array.from(map.entries())
    .map(([year, items]) => ({ year, items }))
    .sort((a, b) => b.year - a.year);
}

export function getSiteStats(posts: PostMeta[]) {
  const totalWords = posts.reduce((acc, p) => acc + p.wordCount, 0);
  const tags = getTagStats(posts);
  const categories = getCategoryStats(posts);
  const start = new Date(SITE.since).getTime();
  const runningDays = Math.max(1, Math.floor((Date.now() - start) / (1000 * 60 * 60 * 24)));

  return {
    postCount: posts.length,
    tagCount: tags.length,
    categoryCount: categories.length,
    totalWords,
    formattedWords:
      totalWords >= 1000 ? `${(totalWords / 1000).toFixed(1)}k` : `${totalWords}`,
    runningDays,
  };
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatMonthDay(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}/${d}`;
}
