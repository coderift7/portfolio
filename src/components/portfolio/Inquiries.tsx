"use client";

import { createContext, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { inquiryTopics, type InquiryTopic } from "./services";
import type { Language } from "./routes";

const InquiryContext = createContext<((topic: InquiryTopic, prefill?: string) => void) | null>(null);

export function InquiryButton({
  children,
  topic = "general",
  className = "button",
  prefill,
}: {
  children: ReactNode;
  topic?: InquiryTopic;
  className?: string;
  /** Suggested message, still editable by the visitor. */
  prefill?: string;
}) {
  const open = useContext(InquiryContext);
  const Icon = className === "button" ? ArrowRight : ArrowUpRight;
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => open?.(topic, prefill)}>
      {children} <Icon aria-hidden="true" size={20} />
    </button>
  );
}

export function InquiryProvider({ children, lang }: { children: ReactNode; lang: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  const [opened, setOpened] = useState(false);
  const [topic, setTopic] = useState<InquiryTopic>("general");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const en = lang === "en";
  const [title, prompt, hint] = inquiryTopics[topic][lang];

  function open(nextTopic: InquiryTopic, prefill = "") {
    if (busy.current) {
      setOpened(true);
      dialog.current?.showModal();
      return;
    }
    form.current?.reset();
    setError("");
    setSubmitted(false);
    setTopic(nextTopic);
    setDraft(prefill);
    setOpened(true);
    dialog.current?.showModal();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;

    const fields = new FormData(event.currentTarget);
    const website = String(fields.get("website") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    // An untouched suggestion or mere spaces satisfy "required" but tell me nothing.
    const reject = (name: string, reason: string) => {
      const field = event.currentTarget.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(reason);
      field.reportValidity();
    };
    if (!message || message === draft.trim()) {
      return reject("message", en ? "Please add a few words about what you need." : "Bitte ergänzen Sie kurz, worum es geht.");
    }
    const name = String(fields.get("name") ?? "").trim();
    if (!name) return reject("name", en ? "Please enter your name." : "Bitte geben Sie Ihren Namen ein.");
    const subject = String(fields.get("subject") ?? "").trim();
    const data = {
      name,
      email: String(fields.get("email") ?? "").trim(),
      subject: topic === "general" ? subject : [title, subject].filter(Boolean).join(" – "),
      message: website ? `${message}\n\nWebsite: ${website}` : message,
      _gotcha: String(fields.get("_gotcha") ?? ""),
    };

    busy.current = true;
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.success === true) {
        setSubmitted(true);
        setError("");
      } else {
        setError(en ? "Your message couldn’t be sent. Please try again or email me directly." : "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt.");
      }
    } catch {
      setError(en ? "The connection was interrupted. You can email me directly." : "Die Verbindung wurde unterbrochen. Sie können mir direkt per E-Mail schreiben.");
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <InquiryContext.Provider value={open}>
      {children}
      <dialog id="ask" ref={dialog} aria-labelledby="inquiry-title" onClose={() => { if (!dialog.current?.open) setOpened(false); }}>
        <button type="button" className="close" aria-label={en ? "Close enquiry" : "Anfrage schließen"} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        <h2 id="inquiry-title">{title}</h2>
        {opened && (submitted ? (
          <div role="status">
            <h3>{en ? "Message sent" : "Nachricht gesendet!"}</h3>
            <p>{en ? "Thank you for your message. I’ll get back to you as soon as I can." : siteConfig.contact.successMessage}</p>
          </div>
        ) : (
          <form method="post" ref={form} onSubmit={submit} aria-labelledby="inquiry-title">
            <label htmlFor="contact-message">{prompt} *</label>
            <small id="contact-hint">{hint}</small>
            <textarea id="contact-message" name="message" rows={draft ? 8 : 3} defaultValue={draft} onInput={(event) => event.currentTarget.setCustomValidity("")} required aria-describedby="contact-hint" />
            <label htmlFor="contact-name">Name *</label>
            <input id="contact-name" name="name" autoComplete="name" onInput={(event) => event.currentTarget.setCustomValidity("")} required />
            <label htmlFor="contact-email">{en ? "Email address for my reply" : "E-Mail-Adresse für die Antwort"} *</label>
            <input id="contact-email" name="email" autoComplete="email" type="email" required />
            {topic === "general" && (
              <>
                <label htmlFor="contact-subject">{en ? "Subject (optional)" : "Betreff (optional)"}</label>
                <input id="contact-subject" name="subject" />
              </>
            )}
            <label htmlFor="contact-website">Website (optional)</label>
            <input id="contact-website" name="website" autoComplete="url" inputMode="url" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
            <div className="privacy-row">
              <input type="checkbox" id="privacy-contact" required />
              <div>
                <label htmlFor="privacy-contact">{en ? "I agree to the processing of my details in line with the privacy policy. *" : "Ich stimme der Verarbeitung meiner Angaben gemäß der Datenschutzerklärung zu. *"}</label>
                <a href="/datenschutz/" target="_blank" rel="noopener noreferrer">{en ? "Privacy policy (German, opens in a new tab)" : "Datenschutzerklärung (öffnet in einem neuen Tab)"}</a>
              </div>
            </div>
            {error && <p className="error" role="alert">{error} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>}
            <button type="submit" className="button" disabled={sending}>
              {sending ? (en ? "Sending…" : "Wird gesendet…") : (en ? "Send enquiry" : "Anfrage senden")} <ArrowRight aria-hidden="true" size={20} />
            </button>
          </form>
        ))}
        <button type="button" className="exit-link" onClick={() => dialog.current?.close()}>
          {submitted || sending ? (en ? "Close" : "Schließen") : (en ? "Close without sending" : "Ohne Senden schließen")}
        </button>
      </dialog>
    </InquiryContext.Provider>
  );
}
