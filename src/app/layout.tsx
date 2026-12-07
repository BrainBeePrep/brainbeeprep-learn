import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { UsageAnalytics } from "@/components/usage-analytics";
import "./globals.css";
export const metadata:Metadata={title:{default:"BrainBeePrep | Learn neuroscience",template:"%s · BrainBeePrep"},description:"Explore neuroscience through illustrated lessons, interactive animations, and knowledge checks.",applicationName:"BrainBeePrep"};
export default function RootLayout({children}:{children:ReactNode}) {return <html lang="en" data-scroll-behavior="smooth"><body><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader/><div id="main-content">{children}</div><footer className="border-t border-line"><div className="page-shell flex flex-wrap justify-between gap-4 py-8 text-sm text-slate"><p>BrainBeePrep · Explore neuroscience, one lesson at a time.</p><div className="flex gap-5"><Link href="/privacy" className="text-link">Privacy</Link><Link href="/learn" className="text-link">Learning library →</Link></div></div></footer><UsageAnalytics/></body></html>;}
