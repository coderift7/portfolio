"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { clearCheckConfirmation, confirmCheck } from "./check-status";
import { portfolioHref, type Language } from "./routes";

type Field = "url" | "email" | "privacy";
type FieldErrors = Partial<Record<Field, string>>;

const subscribe = () => () => undefined;
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const messages = {
  de: {
    urlEmpty: "Bitte tragen Sie die Adresse Ihrer Website ein.",
    urlInvalid: "Das sieht nicht nach einer vollständigen Website-Adresse aus.",
    emailEmpty: "Bitte tragen Sie Ihre E-Mail-Adresse ein, damit ich Ihnen den Report schicken kann.",
    emailInvalid: "Diese E-Mail-Adresse scheint unvollständig zu sein.",
    privacyMissing: "Bitte bestätigen Sie die Datenschutzerklärung, damit ich den Check durchführen darf.",
    rateLimited: "Gerade kommen viele Anfragen an. Bitte versuchen Sie es in einer Stunde noch einmal.",
    serverError: "Das hat gerade nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie mir direkt.",
  },
  en: {
    urlEmpty: "Please enter your website address.",
    urlInvalid: "Please enter a complete website address.",
    emailEmpty: "Please enter your email address so I can send you the report.",
    emailInvalid: "This email address looks incomplete.",
    privacyMissing: "Please agree to the privacy policy so I can run your website check.",
    rateLimited: "I’m receiving a lot of requests. Please try again in an hour.",
    serverError: "Something went wrong. Please try again later or email me directly.",
  },
};

function normalizeUrl(raw: string): string {
  return raw && !/^https?:\/\//i.test(raw) ? `https://${raw}` : raw;
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return /^(https?):$/.test(url.protocol) && url.hostname.includes(".") && !url.username && !url.password;
  } catch {
    return false;
  }
}

export default function CheckForm({ lang, headingId }: { lang: Language; headingId: string }) {
  const router = useRouter();
  const id = useId();
  const ready = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const busy = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);
  const en = lang === "en";
  const copy = messages[lang];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    setSubmitError("");
    const form = event.currentTarget;
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    const raw = field("url").value.trim();
    const url = normalizeUrl(raw);
    const email = field("email").value.trim();
    const name = field("name").value.trim();

    const nextErrors: FieldErrors = {};
    if (!raw) nextErrors.url = copy.urlEmpty;
    else if (!isValidUrl(url)) nextErrors.url = copy.urlInvalid;
    if (!email) nextErrors.email = copy.emailEmpty;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) nextErrors.email = copy.emailInvalid;
    if (!field("privacy").checked) nextErrors.privacy = copy.privacyMissing;
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      requestAnimationFrame(() => field(firstError).focus());
      return;
    }

    busy.current = true;
    setSending(true);
    clearCheckConfirmation();
    let accepted = false;
    try {
      const response = await fetch("/api/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, email, name, tier: "b", honeypot: field("_gotcha").value }),
      });
      const result = await response.json().catch(() => null);
      accepted = response.ok && (result?.success === true || result?.status === "queued");
      if (accepted) {
        confirmCheck();
        form.reset();
        router.push(portfolioHref(lang, "thanks"));
      } else {
        setSubmitError(response.status === 429 ? copy.rateLimited : copy.serverError);
      }
    } catch {
      setSubmitError(copy.serverError);
    } finally {
      if (!accepted) {
        busy.current = false;
        setSending(false);
      }
    }
  }

  return (
    <form className="check-form" method="post" onSubmit={submit} noValidate aria-labelledby={headingId}>
      <noscript>
        <p>{en ? "Enable JavaScript to request a check on this page, or write to " : "Aktivieren Sie JavaScript für den Check oder schreiben Sie an "}<a href="mailto:michael@hoeger.dev">michael@hoeger.dev</a>.</p>
      </noscript>
      <fieldset disabled={!ready}>
        <label htmlFor={`${id}-url`}>{en ? "Website address" : "Ihre Website-Adresse"} *</label>
        <input id={`${id}-url`} name="url" required autoComplete="url" inputMode="url" spellCheck={false} aria-invalid={Boolean(errors.url) || undefined} aria-describedby={[`${id}-url-hint`, errors.url && `${id}-url-error`].filter(Boolean).join(" ")} />
        <small id={`${id}-url-hint`}>{en ? "You can leave out www." : "Ohne www geht es auch."}</small>
        {errors.url && <p className="error" id={`${id}-url-error`} role="alert">{errors.url}</p>}
        <label htmlFor={`${id}-email`}>{en ? "Email for the report" : "Ihre E-Mail-Adresse für den Bericht"} *</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" spellCheck={false} aria-invalid={Boolean(errors.email) || undefined} aria-describedby={errors.email ? `${id}-email-error` : undefined} />
        {errors.email && <p className="error" id={`${id}-email-error`} role="alert">{errors.email}</p>}
        <label htmlFor={`${id}-name`}>{en ? "Name (optional)" : "Ihr Name (optional)"}</label>
        <input id={`${id}-name`} name="name" autoComplete="name" maxLength={120} />
        <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
        <div className="privacy-row">
          <input id="privacy" name="privacy" type="checkbox" required aria-invalid={Boolean(errors.privacy) || undefined} aria-describedby={errors.privacy ? `${id}-privacy-error` : undefined} />
          <div>
            <label htmlFor="privacy">{en ? "I have read the privacy policy and agree to the processing of my details for the website check. *" : "Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Angaben für den Website-Check zu. *"}</label>
            <a href="/datenschutz/#website-check" target="_blank" rel="noopener noreferrer">{en ? "Privacy policy (German, opens in a new tab)" : "Datenschutzerklärung (öffnet in einem neuen Tab)"}</a>
          </div>
        </div>
        {errors.privacy && <p className="error" id={`${id}-privacy-error`} role="alert">{errors.privacy}</p>}
        {submitError && <p className="error" role="alert">{submitError} {submitError === copy.serverError && <a href="mailto:michael@hoeger.dev">michael@hoeger.dev</a>}</p>}
        <button type="submit" className="button" disabled={sending}>
          {sending ? (en ? "Sending…" : "Wird gesendet…") : (en ? "Request a free website check" : "Kostenlosen Website-Check anfordern")} <ArrowRight aria-hidden="true" size={20} />
        </button>
        <p className="sr-only" aria-live="polite">{sending ? (en ? "Sending your request." : "Ihre Anfrage wird gesendet.") : ""}</p>
      </fieldset>
    </form>
  );
}
