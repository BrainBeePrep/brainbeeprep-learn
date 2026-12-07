import { z } from "zod";

export const sourceReferenceSchema = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  year: z.number().int().min(1900).max(2200),
  url: z.url().optional(),
  note: z.string().optional(),
});

export const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string().min(1) }),
  z.object({ type: z.literal("heading"), id: z.string().min(1), text: z.string().min(1) }),
  z.object({ type: z.literal("list"), items: z.array(z.string().min(1)).min(1) }),
  z.object({
    type: z.literal("diagram"),
    title: z.string().min(1),
    alt: z.string().min(1),
    nodes: z.array(z.object({ id: z.string().min(1), label: z.string().min(1) })).min(2),
    caption: z.string().min(1),
  }),
]);

export const topicSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  description: z.string().min(1),
  order: z.number().int().nonnegative(),
  icon: z.string().optional(),
});

export const lessonSchema = z.object({
  interactiveModule: z.string().startsWith("/content/").optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  topicId: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  objectives: z.array(z.string().min(1)).min(1),
  sections: z.array(contentBlockSchema).min(1),
  keyTerms: z.array(z.object({ term: z.string().min(1), definition: z.string().min(1) })),
  commonConfusions: z.array(z.object({ title: z.string().min(1), explanation: z.string().min(1) })),
  checkpointQuestionIds: z.array(z.string().min(1)).max(5),
  sourceReferences: z.array(sourceReferenceSchema).min(1),
  order: z.number().int().nonnegative(),
  status: z.enum(["demo", "reviewed"]).default("reviewed"),
});

export const answerOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

export const questionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  topicId: z.string().min(1),
  lessonSlug: z.string().min(1),
  prompt: z.string().min(1),
  image: z.object({ src: z.string().min(1), alt: z.string().min(1) }).optional(),
  options: z.array(answerOptionSchema).length(4).refine(
    (options) => new Set(options.map((option) => option.id)).size === options.length,
    "Answer option IDs must be unique",
  ),
  correctOptionId: z.string().min(1),
  explanation: z.string().min(1),
  difficulty: z.enum(["introductory", "intermediate", "advanced"]),
  sourceReference: sourceReferenceSchema,
  status: z.enum(["demo", "reviewed"]).default("reviewed"),
}).refine(
  (question) => question.options.some((option) => option.id === question.correctOptionId),
  { message: "correctOptionId must match an option ID", path: ["correctOptionId"] },
);

export type Topic = z.infer<typeof topicSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Question = z.infer<typeof questionSchema>;
export type SourceReference = z.infer<typeof sourceReferenceSchema>;

const librarySchema = z.object({
  topics: z.array(topicSchema),
  lessons: z.array(lessonSchema),
  questions: z.array(questionSchema),
}).superRefine((library, context) => {
  const topicIds = new Set(library.topics.map((topic) => topic.id));
  const lessonSlugs = new Set(library.lessons.map((lesson) => lesson.slug));
  const questionIds = new Set(library.questions.map((question) => question.id));

  if (topicIds.size !== library.topics.length) context.addIssue({ code: "custom", message: "Topic IDs must be unique", path: ["topics"] });
  if (lessonSlugs.size !== library.lessons.length) context.addIssue({ code: "custom", message: "Lesson slugs must be unique", path: ["lessons"] });
  if (questionIds.size !== library.questions.length) context.addIssue({ code: "custom", message: "Question IDs must be unique", path: ["questions"] });

  library.lessons.forEach((lesson, index) => {
    if (!topicIds.has(lesson.topicId)) context.addIssue({ code: "custom", message: `Unknown topicId: ${lesson.topicId}`, path: ["lessons", index, "topicId"] });
    lesson.checkpointQuestionIds.forEach((id) => {
      if (!questionIds.has(id)) context.addIssue({ code: "custom", message: `Unknown checkpoint question: ${id}`, path: ["lessons", index, "checkpointQuestionIds"] });
    });
  });
  library.questions.forEach((question, index) => {
    if (!topicIds.has(question.topicId)) context.addIssue({ code: "custom", message: `Unknown topicId: ${question.topicId}`, path: ["questions", index, "topicId"] });
    if (!lessonSlugs.has(question.lessonSlug)) context.addIssue({ code: "custom", message: `Unknown lessonSlug: ${question.lessonSlug}`, path: ["questions", index, "lessonSlug"] });
  });
});

export type ContentLibrary = z.infer<typeof librarySchema>;

export function validateLibrary(input: unknown, label = "content library"): ContentLibrary {
  const result = librarySchema.safeParse(input);
  if (!result.success) {
    const detail = z.prettifyError(result.error);
    throw new Error(`Invalid ${label}. Fix the static content files before starting the app.\n${detail}`);
  }
  return result.data;
}
