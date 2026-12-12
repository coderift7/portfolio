"use client";

import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import Logo from "@/components/Logo";
import { resetConsent } from "@/lib/consent";
import { InquiryButton } from "./Inquiries";
import { portfolioHref, type Language, type PortfolioRoute } from "./routes";

export function PortfolioControls({ lang, route }: { lang: Language; route: PortfolioRoute }) {
  const en = lang === "en";
  const [open, setOpen] = useState(false);
  const [suffix, setSuffix] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const home = portfolioHref(lang, "home");
  const fitness = portfolioHref(lang, "fitness");
  const check = portfolioHref(lang, "check");
  const section = (id: string) => `${route === "home" ? "" : home}#${id}`;

  useEffect(() => {
    const readLocation = () => setSuffix(window.location.search + window.location.hash);
    readLocation();
    window.addEventListener("hashchange", readLocation);
    window.addEventListener("popstate", readLocation);
    return () => {
      window.removeEventListener("hashchange", readLocation);
      window.removeEventListener("popstate", readLocation);
    };
  }, []);

  return (
    <header className="wrap" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <a className="brand" href={home} aria-label={en ? "Michael Höger – Home" : "Michael Höger – Startseite"}>
        <span lang="de" className="identity"><Logo /></span>
      </a>
      <button ref={trigger} type="button" className="menu" aria-label={en ? "Menu" : "Menü"} aria-expanded={open} aria-controls="portfolio-nav" onClick={() => setOpen(!open)}>
        <span>{en ? "Menu" : "Menü"}</span><Menu aria-hidden="true" />
      </button>
      <nav id="portfolio-nav" className={open ? "open" : undefined} aria-label={en ? "Main navigation" : "Hauptmenü"}>
        <a href={section("beispiel")} onClick={() => setOpen(false)}>{en ? "Client work" : "Kundenprojekte"}</a>
        <a href={section("produkte")} onClick={() => setOpen(false)}>{en ? "My products" : "Eigene Produkte"}</a>
        <a href={section("leistungen")} onClick={() => setOpen(false)}>{en ? "Services" : "Leistungen"}</a>
        <a href={fitness} aria-current={route === "fitness" ? "page" : undefined}>{en ? "For trainers" : "Für Trainer"}</a>
        <a href={route === "home" ? "#website-check" : check} aria-current={route === "check" ? "page" : undefined} onClick={() => setOpen(false)}>
          {en ? "Website check" : "Website-Check"}
        </a>
        <InquiryButton className="contact">{en ? "Contact" : "Kontakt"}</InquiryButton>
      </nav>
      <div className="langs" role="group" aria-label={en ? "Language" : "Sprache"}>
        {(["de", "en"] as const).map((target) => (
          <a key={target} lang={target} hrefLang={target} aria-label={target === "en" ? "English" : "Deutsch"} aria-current={target === lang ? "true" : undefined} href={portfolioHref(target, route) + suffix}>
            {target.toUpperCase()}
          </a>
        ))}
      </div>
    </header>
  );
}

export function CookieSettings({ lang }: { lang: Language }) {
  return (
    <button type="button" onClick={() => {
      resetConsent();
      window.location.reload();
    }}>{lang === "en" ? "Cookie settings" : "Cookie-Einstellungen"}</button>
  );
}
