import Link from "next/link";
export default function NotFound(){return <main className="page-shell py-24"><h1 className="font-display text-4xl">Lesson not found</h1><p className="mt-4 text-slate">Explore the available chapters in our learning library.</p><Link href="/learn" className="text-link mt-6 inline-block">Return to learning →</Link></main>}
