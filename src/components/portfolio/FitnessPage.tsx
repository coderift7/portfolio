import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Exhibit, BodyProcess } from "./Gallery";
import { InquiryButton } from "./Inquiries";
import PortfolioFrame from "./PortfolioFrame";
import { portfolioHref, type Language } from "./routes";
import { productHref, products } from "./products";
import { inquiryTopics } from "./services";
import { CheckDetails, CheckSection } from "./WebsiteCheck";
import { BreadcrumbSchema, FaqSchema, fitnessFaq } from "./seo";

export default function FitnessPage({ lang }: { lang: Language }) {
  const en = lang === "en";

  return (
    <PortfolioFrame lang={lang} route="fitness">
      <BreadcrumbSchema lang={lang} route="fitness" />
      <FaqSchema items={fitnessFaq[lang]} />
      <section className="hero wrap">
        <div className="copy">
          <div className="person">
            <Image className="headshot" src="/images/michael-hero.webp" alt="Michael Höger" width={72} height={72} loading="eager" />
            <a href={portfolioHref(lang, "story")}>
              <b>Michael Höger</b><span>{en ? "Web design in Limburg" : "Webdesign aus Limburg"}</span>
            </a>
          </div>
          <h1>{en ? "From finding a workout to booking a consultation" : "Vom Trainingsangebot zum ersten Gespräch"}</h1>
          <p>
            {en ? "You can get started without a website. See how Body Process helps clients explore training options, check prices and get in touch on their phones." : "Auch ohne eigene Website können Sie direkt starten. Body Process zeigt, wie Kunden am Handy Training, Preise und Kontakt finden."}
          </p>
          <div className="actions">
            <InquiryButton topic="fitness">{inquiryTopics.fitness[lang][0]}</InquiryButton>
            <a href="#check">{en ? "Get a free check of my website" : "Vorhandene Website kostenlos prüfen"}</a>
          </div>
        </div>
        <Exhibit lang={lang} />
      </section>
      <BodyProcess lang={lang} fitness />
      <section className="wrap after">
        <h2>{en ? "Already have a website?" : "Sie haben schon eine Website?"}</h2>
        <div>
          <p>{en ? "The free check shows how fast your website loads and how it works on a phone. If you’re starting from scratch, let’s talk about your services." : "Der kostenlose Check zeigt, wie schnell Ihre Seite lädt und wie sie auf dem Handy funktioniert. Wenn Sie neu starten, können Sie direkt mit mir über Ihr Angebot sprechen."}</p>
          <a className="link" href="#check">{en ? "Get a free check of my website" : "Vorhandene Website kostenlos prüfen"} <ArrowUpRight aria-hidden="true" size={18} /></a>
        </div>
      </section>
      <section className="wrap listing">
        <h2>{en ? "Want clients to find you on Trainerfinden?" : "Möchten Sie auf Trainerfinden gefunden werden?"}</h2>
        <a className="button" href={productHref(products[0], lang) + "#profilarten"} rel="noreferrer">
          {en ? "List your trainer profile" : "Als Trainer eintragen"} <ArrowUpRight aria-hidden="true" size={18} />
        </a>
      </section>
      <CheckSection lang={lang} fitness />
      <CheckDetails lang={lang} />
      <section className="wrap common-questions" id="faq">
        <h2>{en ? "Frequently asked questions" : "Gut zu wissen"}</h2>
        {fitnessFaq[lang].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>
    </PortfolioFrame>
  );
}

