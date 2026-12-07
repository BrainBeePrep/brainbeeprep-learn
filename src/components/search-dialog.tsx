"use client";

import { useRouter } from "next/navigation";
import { ArrowUpDown, BookOpen, CornerDownLeft, FolderOpen, Search, TextCursorInput } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { lessons, topics } from "@/lib/content";
import { buildSearchEntries, searchContent } from "@/lib/search";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const icons = { Lesson: BookOpen, Topic: FolderOpen, "Key term": TextCursorInput } as const;

export function SearchDialog({ mobile = false }: { mobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const entries = useMemo(() => buildSearchEntries(topics, lessons), []);
  const results = useMemo(() => searchContent(entries, query), [entries, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const choose = (href: string) => { setOpen(false); setQuery(""); router.push(href); };
  const groups = ["Topic", "Lesson", "Key term"] as const;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button type="button" onClick={() => setOpen(true)} className={mobile ? "flex min-h-11 w-full items-center gap-2 rounded-xl border border-line bg-surface px-3 text-left text-sm font-semibold text-slate" : "ml-auto flex min-h-10 items-center gap-2 rounded-[11px] border border-navy/15 bg-surface px-2.5 text-sm font-semibold text-slate transition-colors hover:border-indigo/40 hover:text-navy md:px-3"} aria-label="Search lessons">
        <Search size={17} aria-hidden="true" /><span className={mobile ? "" : "hidden lg:inline"}>Search knowledge</span>{!mobile && <kbd className="ml-1 hidden rounded-md border border-line bg-background px-1.5 py-0.5 text-[10px] font-semibold text-muted lg:inline">Ctrl K</kbd>}
      </button>
      <DialogContent onOpenAutoFocus={(event) => { event.preventDefault(); inputRef.current?.focus(); }}>
        <DialogTitle className="sr-only">Search the learning library</DialogTitle>
        <DialogDescription className="sr-only">Search lessons, topics, and key terms. Use arrow keys to move and Enter to open.</DialogDescription>
        <div className="flex items-center gap-3 border-b border-line px-5 py-4 pr-14">
          <Search className="shrink-0 text-muted" size={20} aria-hidden="true" />
          <input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); }} onKeyDown={(event) => {
            if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => Math.min(results.length - 1, value + 1)); }
            if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => Math.max(0, value - 1)); }
            if (event.key === "Enter" && results[active]) { event.preventDefault(); choose(results[active].href); }
          }} className="min-w-0 flex-1 bg-transparent text-base text-navy outline-none placeholder:text-muted" placeholder="Search a term, topic, or lesson…" aria-label="Search query" aria-controls="search-results" aria-activedescendant={results[active]?.id} />
        </div>
        <div id="search-results" className="max-h-[60vh] overflow-y-auto p-3" role="listbox" aria-label="Search results">
          {!query.trim() && <div className="px-3 py-10 text-center"><span className="mx-auto grid size-10 place-items-center rounded-xl bg-indigo-soft text-indigo"><Search size={19} /></span><p className="mt-3 text-sm font-semibold text-navy">Search the study atlas</p><p className="mt-1 text-xs text-slate">Try a topic, lesson title, or key term.</p></div>}
          {query.trim() && results.length === 0 && <div className="px-3 py-9 text-center"><p className="font-semibold text-navy">No matching lessons yet</p><p className="mt-1 text-sm text-slate">Try a broader term, or check back as the library grows.</p></div>}
          {groups.map((group) => {
            const grouped = results.filter((result) => result.type === group);
            if (!grouped.length) return null;
            return <section key={group} className="mb-3" aria-label={`${group} results`}><p className="px-3 py-2 text-xs font-bold uppercase tracking-[.09em] text-muted">{group}</p>{grouped.map((result) => {
              const index = results.indexOf(result); const Icon = icons[result.type];
              return <button key={result.id} id={result.id} role="option" aria-selected={index === active} onMouseEnter={() => setActive(index)} onClick={() => choose(result.href)} className={`flex w-full items-start gap-3 rounded-xl border-l-2 px-3 py-3 text-left transition-colors ${index === active ? "border-indigo bg-indigo-soft" : "border-transparent hover:bg-surface-cool"}`}><span className="mt-0.5 text-indigo"><Icon size={18} /></span><span><span className="block text-sm font-semibold text-navy">{result.title}</span><span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate">{result.snippet}</span></span></button>;
            })}</section>;
          })}
        </div>
        <div className="hidden items-center gap-4 border-t border-line bg-surface-cool/70 px-5 py-2.5 text-[10px] font-semibold text-muted sm:flex"><span className="flex items-center gap-1.5"><ArrowUpDown size={12} /> Navigate</span><span className="flex items-center gap-1.5"><CornerDownLeft size={12} /> Open</span><span className="ml-auto">Esc to close</span></div>
      </DialogContent>
    </Dialog>
  );
}
