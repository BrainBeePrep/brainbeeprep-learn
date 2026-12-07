import Fuse from "fuse.js";
import type { Lesson, Topic } from "@/lib/content/schemas";

export type SearchEntry = { id: string; type: "Lesson" | "Topic" | "Key term"; title: string; snippet: string; href: string; searchText: string };

export function buildSearchEntries(topics: Topic[], lessons: Lesson[]): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const topic of topics) {
    const firstLesson = lessons.find((lesson) => lesson.topicId === topic.id);
    entries.push({ id: `topic-${topic.id}`, type: "Topic", title: topic.title, snippet: topic.description, href: firstLesson ? `/learn/${firstLesson.slug}` : `/learn#topic-${topic.id}`, searchText: `${topic.title} ${topic.description}` });
  }
  for (const lesson of lessons) {
    entries.push({ id: `lesson-${lesson.slug}`, type: "Lesson", title: lesson.title, snippet: lesson.summary, href: `/learn/${lesson.slug}`, searchText: `${lesson.title} ${lesson.summary}` });
    for (const term of lesson.keyTerms) entries.push({ id: `term-${lesson.slug}-${term.term}`, type: "Key term", title: term.term, snippet: `${term.definition} · ${lesson.title}`, href: `/learn/${lesson.slug}#key-terms`, searchText: `${term.term} ${term.definition} ${lesson.title}` });
  }
  return entries;
}

export function searchContent(entries: SearchEntry[], query: string): SearchEntry[] {
  const normalized = query.trim();
  if (!normalized) return [];
  const fuse = new Fuse(entries, { keys: ["title", "searchText"], threshold: 0.35, ignoreLocation: true, includeScore: true });
  return fuse.search(normalized).slice(0, 12).map((result) => result.item);
}
