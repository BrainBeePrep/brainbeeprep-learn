"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Lesson, Topic } from "@/lib/content/schemas";

export function InteractiveLesson({ lesson, topic, moduleIndex, moduleCount, previous, next }: { lesson: Lesson; topic: Topic; moduleIndex: number; moduleCount: number; previous?: Lesson; next?: Lesson }) {
  const moduleUrl = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${lesson.interactiveModule}`;
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const iframe = frame.current;
    if (!iframe) return;
    let cleanupDocument = () => {};
    const connect = () => {
      cleanupDocument();
      const doc = iframe.contentDocument;
      if (!doc?.body) return;
      const style = doc.createElement("style");
      style.textContent = "html, body { overflow: hidden !important; min-height: 0 !important; }";
      doc.head.appendChild(style);
      let pending = 0;
      const resize = () => {
        cancelAnimationFrame(pending);
        pending = requestAnimationFrame(() => {
          const height = Math.ceil(Math.max(doc.body.scrollHeight, doc.body.getBoundingClientRect().height));
          iframe.style.height = `${Math.max(620, height)}px`;
        });
      };
      const observer = new ResizeObserver(resize);
      observer.observe(doc.body);
      const navigate = (event: MouseEvent) => {
        const anchor = (event.target as Element)?.closest?.('a[href^="#"]');
        const hash = anchor?.getAttribute("href")?.slice(1);
        if (!hash) return;
        const target = doc.getElementById(decodeURIComponent(hash));
        if (!target) return;
        event.preventDefault();
        window.scrollTo({ top: window.scrollY + iframe.getBoundingClientRect().top + target.getBoundingClientRect().top - 90, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      };
      doc.addEventListener("click", navigate);
      doc.addEventListener("load", resize, true);
      window.addEventListener("resize", resize);
      resize();
      cleanupDocument = () => {
        observer.disconnect();
        cancelAnimationFrame(pending);
        doc.removeEventListener("click", navigate);
        doc.removeEventListener("load", resize, true);
        window.removeEventListener("resize", resize);
        style.remove();
      };
    };
    iframe.addEventListener("load", connect);
    if (iframe.contentDocument?.readyState === "complete") connect();
    return () => { iframe.removeEventListener("load", connect); cleanupDocument(); };
  }, [lesson.slug]);
  return <main className="pb-20">
    <div className="page-shell py-5">
      <Link href={`/learn#topic-${topic.id}`} className="text-link">← Chapter {topic.order} · {topic.title}</Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Module {moduleIndex + 1} of {moduleCount}</p>
        <a href={moduleUrl} target="_blank" rel="noopener noreferrer" className="text-link">Open full-page module ↗</a>
      </div>
    </div>
    <iframe key={lesson.slug} ref={frame} src={moduleUrl} title={`Chapter ${topic.order}: ${lesson.title}`} className="block w-full border-y border-line bg-white" scrolling="no" style={{ height: 620, minHeight: 620 }} allowFullScreen />
    <div className="page-shell mt-6 flex flex-wrap items-center justify-between gap-4">
      <div>{previous && <Link href={`/learn/${previous.slug}`} className="text-link">← {previous.title}</Link>}</div>
      <div>{next ? <Link href={`/learn/${next.slug}`} className="text-link">{next.title} →</Link> : <Link href="/learn" className="text-link">All chapters →</Link>}</div>
    </div>
  </main>;
}
