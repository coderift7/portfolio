"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const NAMES: Record<string, string> = {
  instagram: "instagram", facebook: "facebook", "fb.com": "facebook", whatsapp: "whatsapp", "wa.me": "whatsapp",
  google: "google", bing: "bing", duckduckgo: "duckduckgo", ecosia: "ecosia", tiktok: "tiktok",
  linkedin: "linkedin", "lnkd.in": "linkedin", youtube: "youtube", "youtu.be": "youtube",
};
const OWN = ["hoeger.dev", "trainerfinden.de", "michselbstfuehren.de", "xn--michselbstfhren-9vb.de", "fitundgesund-kurs.de", "finanziellgutaufgestellt.de", "studiovorsprung.de", "ki-mit-michael.de", "leruvio.de", "gymatlas.de", "kinevato.com", "athlevato.com"];
const MARKS: Record<string, string> = { ig: "instagram", fb: "facebook", wa: "whatsapp", karte: "karte", mail: "mail", tiktok: "tiktok" };

function source(): string {
  let host = "";
  try { host = new URL(document.referrer).hostname.toLowerCase(); } catch { /* no referrer */ }
  if (host === location.hostname) return "intern";
  const mark = MARKS[new URLSearchParams(location.search).get("von") ?? ""];
  if (mark) return mark;
  if (!host) return "direkt";
  if (OWN.some((d) => host === d || host.endsWith(`.${d}`))) return "eigene";
  const key = Object.keys(NAMES).find((k) => (k.includes(".") ? host === k || host.endsWith(`.${k}`) : host.split(".").includes(k)));
  return key ? NAMES[key] : "andere";
}

/**
 * Counts page views on our own server: page path and a rough source only.
 * No cookies, no storage, no identifiers. Respects Do Not Track and Global
 * Privacy Control. The other sites use the same logic as /besuch.js.
 */
export default function VisitCounter() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const n = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (n.webdriver || n.globalPrivacyControl || n.doNotTrack === "1" || location.protocol !== "https:") return;
    let sent = false;
    let timer: number | undefined;
    // A page counts once it was really on screen for two seconds.
    const watch = () => {
      window.clearTimeout(timer);
      if (sent || document.visibilityState !== "visible") return;
      timer = window.setTimeout(() => {
        sent = true;
        const from = first.current ? source() : "intern";
        first.current = false;
        fetch("/besuch", { method: "POST", body: `${from} ${location.pathname}`, credentials: "omit", referrerPolicy: "no-referrer", keepalive: true }).catch(() => {});
      }, 2000);
    };
    document.addEventListener("visibilitychange", watch);
    watch();
    return () => { window.clearTimeout(timer); document.removeEventListener("visibilitychange", watch); };
  }, [pathname]);

  return null;
}
