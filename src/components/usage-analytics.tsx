"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const endpoint = process.env.NEXT_PUBLIC_GOATCOUNTER_ENDPOINT ?? "";
const configured = /^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/.test(endpoint);
type Count = {path:string; title:string; referrer:string; event?:boolean; no_session?:boolean};
declare global { interface Window { goatcounter?: {no_onload?:boolean; endpoint?:string; count?:(data:Count)=>void}; } }
export function UsageAnalytics() {
  const pathname = usePathname();
  const lastPage = useRef("");
  useEffect(() => {
    // Remove this site's retired Google Analytics preferences and cookies, if present.
    try { localStorage.removeItem("brainbeeprep-analytics-consent"); } catch { /* Storage may be blocked. */ }
    const cookiePath = process.env.NEXT_PUBLIC_BASE_PATH || "/";
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${location.hostname}`]) document.cookie = `${name}=; Max-Age=0; path=${cookiePath}${domain}; SameSite=Lax`;
    }
    if (!configured || navigator.doNotTrack === "1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl) return;
    let script = document.getElementById("brainbee-aggregate-analytics") as HTMLScriptElement | null;
    if (!script) {
      window.goatcounter = {no_onload:true, endpoint};
      script = document.createElement("script"); script.id = "brainbee-aggregate-analytics"; script.async = true;
      script.src = "https://gc.zgo.at/count.js"; script.dataset.goatcounter = endpoint;
      script.referrerPolicy = "no-referrer";
      document.head.appendChild(script);
    }
    const countPage = () => {
      const path = location.pathname;
      if (!window.goatcounter?.count || lastPage.current === path) return;
      lastPage.current = path;
      window.goatcounter.count({path, title:document.title, referrer:""});
    };
    script.addEventListener("load", countPage);
    countPage();
    const countClick = (event: MouseEvent) => {
      const anchor = (event.target as Element)?.closest?.("a[href]");
      if (!anchor || !window.goatcounter?.count) return;
      const target = new URL(anchor.getAttribute("href")!, location.href);
      if (target.origin !== location.origin || target.pathname === location.pathname) return;
      window.goatcounter.count({path:`click:${target.pathname}`, title:`Navigation to ${target.pathname}`, referrer:"", event:true, no_session:true});
    };
    document.addEventListener("click", countClick);
    return () => { script.removeEventListener("load", countPage); document.removeEventListener("click", countClick); };
  }, [pathname]);
  return null;
}
