import { InteractiveLesson } from "@/components/interactive-lesson";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLesson, getTopic, lessons, getLessonsForTopic } from "@/lib/content";
export function generateStaticParams() { return lessons.map(lesson => ({ lessonSlug: lesson.slug })); }
export async function generateMetadata({params}: {params: Promise<{lessonSlug:string}>}):Promise<Metadata> {
 const lesson = getLesson((await params).lessonSlug); return { title: lesson?.title ?? "Lesson not found", description: lesson?.summary };
}
export default async function LessonPage({params}: {params: Promise<{lessonSlug:string}>}) {
 const lesson = getLesson((await params).lessonSlug); if (!lesson?.interactiveModule) notFound();
 const topic = getTopic(lesson.topicId); if (!topic) notFound();
 const chapter = getLessonsForTopic(topic.id); const index = chapter.findIndex(item => item.slug === lesson.slug);
 return <InteractiveLesson lesson={lesson} topic={topic} moduleIndex={index} moduleCount={chapter.length} previous={chapter[index-1]} next={chapter[index+1]} />;
}
