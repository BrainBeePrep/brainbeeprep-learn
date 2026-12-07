"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const configured = /^G-[A-Z0-9]+$/.test(measurementId);
const preferenceKey = "brainbeeprep-analytics-consent";
const preferenceEvent = "brainbeeprep-analytics-preference";
type Choice = "allow" | "deny" | "unset";
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
function preference(): Choice {
  try { const value = localStorage.getItem(preferenceKey); return value === "allow" || value === "deny" ? value : "unset"; } catch { return "unset"; }
}
function subscribe(callback: () => void) {
  window.addEventListener(preferenceEvent, callback); window.addEventListener("storage", callback);
  return () => { window.removeEventListener(preferenceEvent, callback); window.removeEventListener("storage", callback); };
}
function choose(value: Choice) {
  try { localStorage.setItem(preferenceKey, value); } catch { /* Unavailable storage leaves analytics disabled. */ }
  window.dispatchEvent(new Event(preferenceEvent));
}
function trackingAllowed(choice: Choice) {
  return configured && choice === "allow" && navigator.doNotTrack !== "1" && !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl;
}
function emit(name: string, details: Record<string, string>) {
  if (!trackingAllowed(preference())) return;
  window.gtag?.("event", name, { send_to: measurementId, ...details });
}
export function UsageAnalytics() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, preference, () => "unset" as Choice);
  const lastPage = useRef("");
  useEffect(() => {
    const allowed = trackingAllowed(choice);
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !allowed;
    if (!allowed) { lastPage.current = ""; return; }
    if (!document.getElementById("brainbee-google-analytics")) {
      window.dataLayer = window.dataLayer || [];
      // Google's command queue uses the arguments object from its documented snippet.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function () { window.dataLayer!.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: "", cookie_path: process.env.NEXT_PUBLIC_BASE_PATH || "/" });
      const script = document.createElement("script"); script.id = "brainbee-google-analytics"; script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`; document.head.appendChild(script);
    }
    const page = location.origin + location.pathname;
    if (lastPage.current !== page) {
      lastPage.current = page;
      window.gtag?.("set", { page_location: page, page_referrer: "" });
      emit("page_view", { page_location: page, page_title: document.title });
      if (pathname.match(/\/learn\/[^/]+\/?$/)) emit("lesson_open", { lesson_slug: pathname.split("/").filter(Boolean).pop()! });
    }
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element)?.closest?.("a[href]");
      if (!anchor) return;
      const target = new URL(anchor.getAttribute("href")!, location.href);
      if (target.origin !== location.origin || target.pathname === location.pathname) return;
      emit("navigation_click", { page_path: location.pathname, target_path: target.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, choice]);
  if (!configured) return null;
  return <>
    <div className="page-shell pb-6 text-sm"><button type="button" className="text-link" onClick={() => choose("unset")}>Analytics preferences</button></div>
    {choice === "unset" && <aside aria-label="Optional website analytics" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 shadow-lg"><p className="font-semibold">Help improve these lessons?</p><p className="mt-2 text-sm leading-6 text-slate">Allow Google Analytics cookies to count visits and navigation clicks. We don’t send your answers or search text. Lessons work either way. <Link href="/privacy" className="text-link">Details</Link></p><div className="mt-4 flex gap-3"><button className="rounded-lg border border-line px-4 py-2 text-sm font-semibold" onClick={() => choose("deny")}>No thanks</button><button className="rounded-lg bg-indigo px-4 py-2 text-sm font-semibold text-white" onClick={() => choose("allow")}>Allow analytics</button></div></aside>}
  </>;
}
