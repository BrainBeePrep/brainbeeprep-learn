import { chapterFiveLessons } from "./chapter-five";
import { chapterSixLessons } from "./chapter-six";
import { chapterOneLessons } from "./chapter-one";
import type { Lesson, Question, Topic } from "@/lib/content/schemas";
import { brainFactsTopics } from "./brain-facts-outline";

export { brainFactsOutlineSections, brainFactsSource } from "./brain-facts-outline";

// The owner-supplied book outline is safe to expose as curriculum structure.
// Approved interactive chapters retain their original runtime; the question bank remains separate.
export const productionTopics: Topic[] = brainFactsTopics;
export const productionLessons: Lesson[] = [...chapterOneLessons, ...chapterFiveLessons, ...chapterSixLessons];
export const productionQuestions: Question[] = [];
