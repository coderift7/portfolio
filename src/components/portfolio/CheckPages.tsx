import Image from "next/image";
import CheckConfirmation from "./CheckConfirmation";
import { InquiryButton } from "./Inquiries";
import PortfolioFrame from "./PortfolioFrame";
import { CheckDetails, CheckSection } from "./WebsiteCheck";
import { BreadcrumbSchema, CheckSchema } from "./seo";
import { portfolioHref, type Language } from "./routes";

export function CheckPage({ lang }: { lang: Language }) {
  return (
    <PortfolioFrame lang={lang} route="check">
      <BreadcrumbSchema lang={lang} route="check" />
      <CheckSchema lang={lang} />
      <CheckSection lang={lang} standalone />
      <CheckDetails lang={lang} />
    </PortfolioFrame>
  );
}

export function ThanksPage({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <PortfolioFrame lang={lang} route="thanks">
      <CheckConfirmation lang={lang} />
      <section className="hero wrap">
        <div className="copy">
          <h2>{en ? "What would you like to improve after your website check?" : "Was möchten Sie nach dem Check verbessern?"}</h2>
          <p>{en ? "Tell me what you’d like to make easier on your website. I’ll explain where I’d start and send you an individual quote." : "Schreiben Sie mir, was auf Ihrer Website leichter werden soll. Ich sage Ihnen, welchen Schritt ich zuerst angehen würde und was die Umsetzung kostet."}</p>
          <div className="actions">
            <InquiryButton topic="check">{en ? "Request a quote" : "Umsetzung anfragen"}</InquiryButton>
            <a href={portfolioHref(lang, "home")}>{en ? "Back to home" : "Zurück zur Startseite"}</a>
          </div>
        </div>
        <figure className="desk">
          <Image src="/images/michael-working.webp" width={1140} height={620} alt={en ? "Michael Höger at his desk" : "Michael Höger an seinem Schreibtisch"} />
          <figcaption>{en ? "Michael Höger · Web design in Limburg" : "Michael Höger · Webdesign aus Limburg"}</figcaption>
        </figure>
      </section>
    </PortfolioFrame>
  );
}
