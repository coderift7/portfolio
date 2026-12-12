import { Gauge, Search, Link2, Check } from "lucide-react";
import CheckForm from "./CheckForm";
import { portfolioHref, type Language } from "./routes";

const benefits = [
  [Gauge, "Ladezeit auf dem Handy", "Mobile loading speed"],
  [Search, "Auffindbarkeit bei Google", "How search engines see your site"],
  [Link2, "Defekte Links und fehlende Bildtexte", "Broken links and missing image descriptions"],
] as const;

const categories = [
  {
    de: ["Ladezeit auf dem Handy", "Wie schnell Ihre Website auf einem simulierten Smartphone lädt."],
    en: ["Mobile loading speed", "How quickly your website loads on a simulated phone."],
  },
  {
    de: ["Bei Google gefunden werden", "Ob Seitentitel, Beschreibung und Überschriften Suchmaschinen beim Einordnen helfen."],
    en: ["Search engine basics", "Whether page titles, descriptions and headings help search engines understand your site."],
  },
  {
    de: ["Sichere Verbindung", "Ob das Zertifikat gültig ist und die Website auf HTTPS weiterleitet."],
    en: ["Secure connection", "Whether the certificate is valid and the site redirects visitors to HTTPS."],
  },
  {
    de: ["Nutzbarkeit", "Automatische Hinweise zu Kontrast, Beschriftungen und Bedienbarkeit."],
    en: ["Usability", "Automated checks for contrast, labels and ease of use."],
  },
  {
    de: ["Pflichtangaben auffindbar", "Ob Impressum, Datenschutzerklärung und ein Cookie-Hinweis erkennbar sind, ohne rechtliche Prüfung der Inhalte."],
    en: ["Easy-to-find legal information", "Whether the legal notice, privacy policy and a cookie notice are detectable. The check looks for their presence."],
  },
  {
    de: ["Links und Bilder", "Bis zu 20 interne Links auf Fehler sowie Bilder auf fehlende Beschreibungen."],
    en: ["Links and images", "Up to 20 internal links for errors, plus images for missing descriptions."],
  },
];

export function CheckSection({ lang, standalone = false, fitness = false }: { lang: Language; standalone?: boolean; fitness?: boolean }) {
  const en = lang === "en";
  const Heading = standalone ? "h1" : "h2";
  const FormHeading = standalone ? "h2" : "h3";
  return (
    <section className="check-area" id="website-check" aria-labelledby="check-title">
      <div className="wrap check-layout" id="check">
        <div className="check-copy">
          <p className="eyebrow"><Check aria-hidden="true" size={18} />{en ? "Free website check" : "Kostenloser Website-Check"}</p>
          <Heading id="check-title">{en ? "What’s slowing your website down?" : "Wo hakt Ihre Website?"}</Heading>
          <p className="check-lead">{en ? "Get practical tips by email on how to improve your website, from page speed to broken links." : "Der kostenlose Check zeigt Ihnen, was Sie auf Ihrer Website verbessern können. Sie erhalten konkrete Tipps per E-Mail."}</p>
          <ul role="list">
            {benefits.map(([Icon, de, english]) => <li key={de}><Icon aria-hidden="true" size={23} />{en ? english : de}</li>)}
          </ul>
        </div>
        <div className="check-panel">
          <div className="check-heading">
            <FormHeading id="check-heading">{en ? "Your website" : "Ihre Website"}</FormHeading>
          </div>
          <p className="check-hint">{en ? "The report is sent by email in German." : "Mit * markierte Felder sind Pflichtfelder."}</p>
          <CheckForm lang={lang} headingId="check-heading" />
          {standalone && <a className="exit-link" href={portfolioHref(lang, "home")}>{en ? "Back to home" : "Zur Startseite"}</a>}
          {fitness && <a className="exit-link" href={portfolioHref(lang, "check")}>{en ? "More about the website check" : "Mehr zum Website-Check"}</a>}
        </div>
      </div>
    </section>
  );
}

export function CheckDetails({ lang }: { lang: Language }) {
  return (
    <section className="wrap check-details" id="pruefpunkte" aria-labelledby="categories-heading">
      <h2 id="categories-heading">{lang === "en" ? "What the check covers" : "Was wir prüfen"}</h2>
      <div className="detail-grid">
        {categories.map((category) => <article key={category.de[0]}><h3>{category[lang][0]}</h3><p>{category[lang][1]}</p></article>)}
      </div>
    </section>
  );
}
