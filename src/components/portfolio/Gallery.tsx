"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight, Maximize, X } from "lucide-react";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { InquiryButton } from "./Inquiries";
import type { Language } from "./routes";

const galleryImages = {
  desktop: ["/images/portfolio/body-process-workstation.webp", 1440, 940, "Body Process mit Justin Scheu-Doms und Einstieg ins Coaching", "Body Process featuring Justin Scheu-Doms and his coaching services"],
  mobile: ["/images/portfolio/body-process-start.webp", 390, 844, "Body Process auf dem Handy, Justin Scheu-Doms", "Justin Scheu-Doms on the Body Process mobile site"],
  training: ["/images/portfolio/body-process-training.webp", 390, 844, "Mobilansicht der Trainingsauswahl vor Ort", "Mobile view of in-person training options"],
  contact: ["/images/portfolio/body-process-contact.webp", 648, 1724, "Leeres Body-Process-Kontaktformular in der Handyansicht", "Blank Body Process contact form on mobile"],
  farm: ["/images/schaeferhof-desktop.webp", 1280, 800, "Auf’m Schäferhof – Schafe auf der Weide", "Auf’m Schäferhof – sheep in a pasture"],
  farmMobile: ["/images/schaeferhof-mobile.webp", 390, 844, "Auf’m Schäferhof auf einem Handy", "Auf’m Schäferhof on a mobile phone"],
} as const;

type View = keyof typeof galleryImages;

const galleryTabs = [
  ["desktop", "Desktop", "Desktop"],
  ["mobile", "Handy", "Mobile"],
  ["training", "Angebote", "Services"],
  ["contact", "Kontaktformular", "Contact form"],
] as const;

const stories = [
  {
    view: "mobile",
    de: ["Angebot entdecken", "Justin stellt sich auf dem Handy mit Gesicht und Namen vor. Der Einstieg führt direkt zu den Coaching-Angeboten."],
    en: ["Explore coaching options", "A photo and a short introduction put a face to Justin’s name. Clients can go straight to his coaching options."],
  },
  {
    view: "training",
    de: ["Training auswählen", "Vor Ort, online oder beides? Für jede Variante sehen Interessierte, wie sie trainieren und mit welchen Kosten sie rechnen können."],
    en: ["Choose a training plan", "In person, online or both? Clients can see how each option works and what it costs."],
  },
  {
    view: "contact",
    de: ["Erstgespräch anfragen", "Im Kontaktformular wählen Interessierte ihr Anliegen und einen Wunschtermin für das Erstgespräch. Die Abbildung zeigt das leere Formular."],
    en: ["Request a consultation", "Clients can choose a topic and a preferred date for their first consultation. The screenshot shows the blank form."],
  },
] as const;

const GalleryContext = createContext<((view: View) => void) | null>(null);

function GalleryImage({ view, lang, eager = false, decorative = false }: { view: View; lang: Language; eager?: boolean; decorative?: boolean }) {
  const [src, width, height, de, en] = galleryImages[view];

  return <Image src={src} width={width} height={height} alt={decorative ? "" : lang === "en" ? en : de} loading={eager ? "eager" : "lazy"} />;
}

export function GalleryProvider({ children, lang }: { children: ReactNode; lang: Language }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View | null>(null);
  const en = lang === "en";
  const farm = view === "farm" || view === "farmMobile";

  function open(nextView: View) {
    setView(nextView);
    dialog.current?.showModal();
  }

  return (
    <GalleryContext.Provider value={open}>
      {children}
      <dialog id="zoom" className={view === "contact" ? "form-photo" : undefined} ref={dialog} onClose={() => { if (!dialog.current?.open) setView(null); }} aria-label={en ? "Project gallery" : "Arbeitsprobe vergrößert"}>
        <button type="button" className="close" aria-label={en ? "Close gallery" : "Galerie schließen"} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        {view && (
          <>
            {!farm && (
              <div className="views" role="group" aria-label={en ? "Gallery views" : "Galerieansichten"}>
                {galleryTabs.map(([key, de, english]) => (
                  <button type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{en ? english : de}</button>
                ))}
              </div>
            )}
            {view === "contact" && <p id="caption">{en ? "Project screenshot · View only" : "Arbeitsprobe · Abbildung ohne Funktion"}</p>}
            <div className="picture" tabIndex={view === "contact" ? 0 : undefined} role={view === "contact" ? "region" : undefined} aria-labelledby={view === "contact" ? "caption" : undefined}>
              <GalleryImage view={view} lang={lang} eager />
            </div>
          </>
        )}
      </dialog>
    </GalleryContext.Provider>
  );
}

function GalleryButton({
  view,
  narrowView,
  label,
  className,
  children,
}: {
  view: View;
  narrowView?: View;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(GalleryContext);

  function show() {
    const initialView = narrowView && window.matchMedia("(max-width: 720px)").matches ? narrowView : view;
    open?.(initialView);
  }

  return (
    <button type="button" data-view={view} className={className} aria-label={label} aria-haspopup="dialog" onClick={show}>
      {children}
    </button>
  );
}

export function Exhibit({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <figure className="exhibit">
      <GalleryButton className="stage" view="desktop" narrowView="mobile">
        <span className="sr-only">{en ? "Enlarge Body Process screenshot" : "Body Process vergrößern"}</span>
        <svg className="lines" aria-hidden="true" viewBox="0 0 700 570" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 38 }, (_, i) => <path key={i} d={`M${-320 + i * 24} -90 C${260 + i * 13} 70 ${-250 + i * 17} 440 ${460 + i * 17} 720`} />)}
        </svg>
        <span className="screen">
          <span className="chrome"><i /><i /><i /><span>body-process.de</span></span>
          <GalleryImage lang={lang} view="desktop" eager decorative />
        </span>
        <span className="phone"><GalleryImage lang={lang} view="training" decorative /></span>
        <span className="mobile-shot"><GalleryImage lang={lang} view="mobile" eager decorative /></span>
        <span className="enlarge"><Maximize aria-hidden="true" size={18} /></span>
      </GalleryButton>
      <figcaption><a href="#beispiel">Body Process <ArrowUpRight aria-hidden="true" size={18} /></a><span>Personal Training</span></figcaption>
    </figure>
  );
}

export function BodyProcess({ lang, fitness }: { lang: Language; fitness: boolean }) {
  const [step, setStep] = useState(0);
  const en = lang === "en";
  const story = stories[step];

  return (
    <section className="story" id="beispiel" aria-labelledby="body-process-heading">
      <div className="wrap spread">
        <div>
          <p className="kicker">Body Process</p>
          <h2 id="body-process-heading">{en ? "How clients find the right training." : "So finden Kunden das passende Training."}</h2>
          <p>{en ? "Follow a client’s journey from browsing on their phone to contacting personal trainer Justin Scheu-Doms." : "Vom ersten Blick aufs Handy bis zur Anfrage bei Personal Trainer Justin Scheu-Doms."}</p>
          <div className="steps">
            {stories.map((item, index) => (
              <div key={item.view}>
                <button type="button" aria-expanded={step === index} aria-controls={`story-step-${index}`} onClick={() => setStep(index)}>
                  <span aria-hidden="true">0{index + 1}</span>{item[lang][0]}<ArrowRight aria-hidden="true" size={20} />
                </button>
                <p id={`story-step-${index}`} hidden={step !== index}>{item[lang][1]}</p>
              </div>
            ))}
          </div>
          <InquiryButton topic={fitness ? "fitness" : "web"}>
            {fitness ? (en ? "Discuss a coaching website" : "Trainer-Website anfragen") : (en ? "Discuss a similar project" : "Ähnliches Projekt besprechen")}
          </InquiryButton>
          <a className="link" href="https://body-process.de/" target="_blank" rel="noopener noreferrer">{en ? "Visit Body Process" : "Body Process live ansehen"}<ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
        <GalleryButton className="shot" view={story.view} label={en ? "Enlarge selected mobile view" : "Gewählte Handyansicht vergrößern"}>
          <GalleryImage lang={lang} view={story.view} /><Maximize aria-hidden="true" />
        </GalleryButton>
      </div>
    </section>
  );
}

export function Farm({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <section className="wrap after hof" aria-labelledby="farm-heading">
      <GalleryButton view="farm" label={en ? "Enlarge the Auf’m Schäferhof website" : "Auf’m Schäferhof vergrößern"}>
        <GalleryImage view="farm" lang={lang} /><Maximize aria-hidden="true" />
      </GalleryButton>
      <div>
        <p className="kicker">Auf’m Schäferhof</p>
        <h2 id="farm-heading">{en ? "A visit to the farm." : "Ein Besuch auf dem Hof."}</h2>
        <p>{en ? "Visitors can browse stories about life on the farm and get in touch with the owners." : "Wer den Hof kennenlernen möchte, kann durch Hofgeschichten blättern und direkt Kontakt aufnehmen."}</p>
        <GalleryButton view="farmMobile" className="link">{en ? "Open mobile view" : "Handyansicht öffnen"} <ArrowUpRight aria-hidden="true" size={18} /></GalleryButton>
        <a className="link" href="https://aufmschaeferhof.de" target="_blank" rel="noopener noreferrer">{en ? "Visit Auf’m Schäferhof" : "Auf’m Schäferhof live ansehen"}<ArrowUpRight aria-hidden="true" size={16} /></a>
      </div>
    </section>
  );
}
