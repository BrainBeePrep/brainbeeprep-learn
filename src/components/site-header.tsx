"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./brand-mark";
import { SearchDialog } from "./search-dialog";
export function SiteHeader() {
 const pathname=usePathname();
 return <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md"><div className="page-shell flex min-h-[76px] flex-wrap items-center gap-4 py-3"><Link href="/" className="flex items-center gap-3" aria-label="BrainBeePrep home"><BrandMark/><span className="font-display text-xl font-semibold">BrainBeePrep</span></Link><nav aria-label="Primary" className="ml-auto flex gap-4 text-sm font-semibold">{[["Home","/"],["Learn","/learn"]].map(([label,href])=><Link key={href} href={href} aria-current={(href==='/'?pathname==='/':pathname.startsWith(href))?'page':undefined} className="text-link">{label}</Link>)}</nav><SearchDialog/></div></header>;
}
