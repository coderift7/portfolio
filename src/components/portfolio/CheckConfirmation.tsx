"use client";

import { useEffect, useSyncExternalStore } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getConsent } from "@/lib/consent";
import { hasCheckConfirmation, trackCheckLead } from "./check-status";
import { portfolioHref, type Language } from "./routes";

const subscribe = () => () => undefined;
const serverSnapshot = () => false;

export default function CheckConfirmation({ lang }: { lang: Language }) {
  const confirmed = useSyncExternalStore(subscribe, hasCheckConfirmation, serverSnapshot);
  const en = lang === "en";

  useEffect(() => {
    if (!confirmed || getConsent() !== "granted") return;
    const track = () => {
      if (typeof window.fbq !== "function" || getConsent() !== "granted") return false;
      trackCheckLead(() => window.fbq("track", "Lead"));
      return true;
    };
    if (track()) return;
    const retry = window.setInterval(() => {
      if (track()) window.clearInterval(retry);
    }, 100);
    const stop = window.setTimeout(() => window.clearInterval(retry), 3000);
    return () => {
      window.clearInterval(retry);
      window.clearTimeout(stop);
    };
  }, [confirmed]);

  return (
    <section className="check-report wrap" aria-labelledby="report-title">
      <div aria-live="polite">
        <p className="eyebrow"><CheckCircle2 aria-hidden="true" size={18} />{en ? "Free website check" : "Kostenloser Website-Check"}</p>
        <h1 id="report-title">
          {confirmed ? (en ? "Your report is being prepared." : "Ihr Report wird erstellt!") : (en ? "After your website check" : "Nach dem Website-Check")}
        </h1>
        <p className="check-lead">
          {confirmed
            ? (en ? "You’ll receive your report in German by email. Please check your spam folder too." : "Sie erhalten Ihren persönlichen Website-Report in Kürze per E-Mail. Bitte prüfen Sie auch Ihren Spam-Ordner.")
            : (en ? "Once you request a check, we’ll prepare your report and send it by email." : "Sobald Sie einen Check anfordern, erstellen wir Ihren Bericht und schicken ihn Ihnen per E-Mail.")}
        </p>
        <a className="link" href={portfolioHref(lang, "check")}>{en ? "Back to the website check" : "Zurück zum Website-Check"} <ArrowUpRight aria-hidden="true" size={18} /></a>
      </div>
      <div className="thanks-note">
        <h2>{en ? "Looking for your report?" : "Sie suchen Ihren Bericht?"}</h2>
        <p>{en ? "The email goes to the address you entered when requesting your check." : "Die E-Mail geht an die Adresse, die Sie beim Check eingetragen haben."}</p>
      </div>
    </section>
  );
}
