import { productionLessons, productionTopics } from "@/content/production";
export const lessons = [...productionLessons].sort((a,b) => a.order-b.order);
export const topics = productionTopics.filter(topic => lessons.some(lesson => lesson.topicId === topic.id)).sort((a,b) => a.order-b.order);
export function getLesson(slug: string) { return lessons.find(lesson => lesson.slug === slug); }
export function getTopic(id: string) { return topics.find(topic => topic.id === id); }
export function getLessonsForTopic(id: string) { return lessons.filter(lesson => lesson.topicId === id); }
