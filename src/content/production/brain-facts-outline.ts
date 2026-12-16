import type { SourceReference, Topic } from "@/lib/content/schemas";

export const brainFactsSource = {
  title: "Brain Facts: A Primer on the Brain and Nervous System",
  publisher: "Society for Neuroscience",
  year: 2018,
  note: "Table-of-contents metadata only. Educational text has not been imported.",
} satisfies SourceReference;

const brainFactsChapters = [
  { id: "brain-basics", title: "Brain Basics", chapter: 1, page: 10 },
  { id: "senses-and-perception", title: "Senses & Perception", chapter: 2, page: 18 },
  { id: "movement", title: "Movement", chapter: 3, page: 26 },
  { id: "learning-memory-and-emotions", title: "Learning, Memory & Emotions", chapter: 4, page: 32 },
  { id: "thinking-planning-and-language", title: "Thinking, Planning & Language", chapter: 5, page: 38 },
  { id: "the-developing-brain", title: "The Developing Brain", chapter: 6, page: 44 },
  { id: "infant-child-and-adolescent-brain", title: "Infant, Child & Adolescent Brain", chapter: 7, page: 49 },
  { id: "adult-and-aging-brain", title: "Adult & Aging Brain", chapter: 8, page: 53 },
  { id: "brain-states", title: "Brain States", chapter: 9, page: 59 },
  { id: "the-body-in-balance", title: "The Body in Balance", chapter: 10, page: 66 },
  { id: "childhood-disorders", title: "Childhood Disorders", chapter: 11, page: 71 },
  { id: "psychiatric-disorders", title: "Psychiatric Disorders", chapter: 12, page: 76 },
  { id: "addiction", title: "Addiction", chapter: 13, page: 81 },
  { id: "injury-and-illness", title: "Injury & Illness", chapter: 14, page: 88 },
  { id: "neurodegenerative-diseases", title: "Neurodegenerative Diseases", chapter: 15, page: 96 },
  { id: "kinds-of-research", title: "Kinds of Research", chapter: 16, page: 105 },
  { id: "solving-human-problems", title: "Solving Human Problems", chapter: 17, page: 112 },
  { id: "neuroscience-in-society", title: "Neuroscience in Society", chapter: 18, page: 118 },
] as const;

export const brainFactsOutlineSections = [
  { id: "introduction", title: "Introduction", kind: "front-matter", page: 4 },
  ...brainFactsChapters.map((chapter) => ({ ...chapter, kind: "chapter" as const })),
  { id: "glossary", title: "Glossary", kind: "reference", page: 122 },
  { id: "neuroscience-resources", title: "Neuroscience Resources", kind: "reference", page: 128 },
  { id: "index", title: "Index", kind: "reference", page: 129 },
] as const;

export const brainFactsTopics: Topic[] = brainFactsChapters.map((chapter) => ({
  id: chapter.id,
  title: chapter.title,
  description: chapter.chapter === 2 ? "Explore vision, hearing, taste, smell, touch and pain in six interactive modules." : chapter.chapter === 3 ? "Follow movement from muscles and reflexes to motor control and learning in five interactive modules." : chapter.chapter === 5 ? "Five interactive modules covering mental representations, language, executive function, decision-making, and social cognition." : (chapter.chapter === 1 || chapter.chapter === 6) ? "Six interactive modules with illustrated lessons, step-by-step animations, and knowledge checks." : `Chapter ${chapter.chapter} begins on page ${chapter.page} in the supplied edition. Lesson material is being prepared.`,
  order: chapter.chapter,
}));
