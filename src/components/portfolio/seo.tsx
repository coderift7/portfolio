import type { Metadata } from "next";
import { siteConfig, siteUrl } from "@/config/site";
import { portfolioHref, type Language, type PortfolioRoute } from "./routes";
import { inquiryTopics, services } from "./services";

const copy = {
  home: {
    de: [siteConfig.meta.title, siteConfig.meta.description],
    en: ["Michael Höger – Websites that help customers get in touch", "Web design and app development in Limburg, Germany. Explore client projects and discuss your website, social media posts or short videos with Michael Höger."],
  },
  story: {
    de: ["Über mich", "Vom Kochlöffel-Schlagzeug zu Websites und Apps: Michael Höger aus Limburg an der Lahn erzählt von Musik, Training, Technik und seinen Lieblingsorten am Wasser."],
    en: ["About me", "From a wooden-spoon drum kit to websites and apps: Michael Höger from Limburg, Germany, on music, training, technology and his favourite places by the water."],
  },
  fitness: {
    de: ["Website-Check für Personal Trainer", "Kostenloser Website-Check für Personal Trainer: Sie erfahren, wie schnell Ihre Website lädt, wie sie auf dem Handy wirkt und ob Google sie richtig einordnen kann. Report per E-Mail."],
    en: ["Web design and website checks for personal trainers", "See how Body Process helps clients find the right training and get in touch. Discuss a website for your coaching business or get a free website check."],
  },
  check: {
    de: ["Kostenloser Website-Check", "Kostenloser technischer Website-Check für Ladezeit, Auffindbarkeit, Nutzbarkeit, sichere Verbindung und kaputte Links. Ergebnis per E-Mail."],
    en: ["Free website check", "Check your site’s speed, search engine basics, secure connection and broken links. Get practical tips by email."],
  },
  thanks: {
    de: ["Vielen Dank! | Website-Check", "Hier erfahren Sie, wie Sie den Bericht zum Website-Check erhalten und Verbesserungen anfragen können."],
    en: ["Thank you | Website check", "Find out how the website check report reaches you and ask about implementing improvements."],
  },
} satisfies Record<PortfolioRoute, Record<Language, readonly [string, string]>>;

const socialImage = "/images/og-image-20261001.png";

export function portfolioMetadata(lang: Language, route: PortfolioRoute): Metadata {
  const [name, description] = copy[route][lang];
  const title = route === "home" || route === "thanks" ? name : `${name} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: {
      canonical: portfolioHref(lang, route),
      languages: {
        de: portfolioHref("de", route),
        en: portfolioHref("en", route),
        "x-default": portfolioHref("de", route),
      },
    },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_GB" : "de_DE",
      alternateLocale: lang === "en" ? "de_DE" : "en_GB",
      url: portfolioHref(lang, route),
      siteName: siteConfig.name,
      title: name,
      description,
      images: [{ url: socialImage, width: 1200, height: 630, alt: name, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", title: name, description, images: [socialImage] },
    robots: { index: route !== "thanks", follow: route !== "thanks" },
  };
}

function Schema({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export function HomeSchema({ lang }: { lang: Language }) {
  const en = lang === "en";
  const url = siteUrl + portfolioHref(lang, "home");
  const description = copy.home[lang][1];

  return (
    <>
      <Schema data={{
        "@type": "Person",
        name: "Michael Höger",
        jobTitle: en ? "App developer and web designer" : "App-Entwickler & Webdesigner",
        description,
        url,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        image: `${siteUrl}/images/michael-hero.webp`,
        sameAs: [
          siteUrl,
          siteConfig.facebook,
          siteConfig.instagram,
          "https://www.provenexpert.com/de-de/michael-hoeger-it-beratung-webdesign/",
        ],
      }} />
      <Schema data={{
        "@type": "ProfessionalService",
        name: "Michael Höger – Webdesign & Digitale Lösungen",
        description,
        url,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        image: siteUrl + socialImage,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Johann-Boppe-Str. 19",
          addressLocality: "Limburg an der Lahn",
          postalCode: "65549",
          addressRegion: "Hessen",
          addressCountry: "DE",
        },
        geo: { "@type": "GeoCoordinates", latitude: 50.3877, longitude: 8.0622 },
        areaServed: { "@type": "Country", name: "DE" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: en ? "Digital services" : "Digitale Dienstleistungen",
          itemListElement: services.map((topic, index) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: inquiryTopics[topic][lang][0] },
            position: index + 1,
          })),
        },
      }} />
      <Schema data={{
        "@type": "WebSite",
        name: "Michael Höger – Webdesign & Digitale Lösungen",
        url,
        description,
        inLanguage: en ? "en" : "de-DE",
        publisher: { "@type": "Person", name: "Michael Höger", url: siteUrl },
      }} />
    </>
  );
}

export function BreadcrumbSchema({ lang, route }: { lang: Language; route: "check" | "fitness" }) {
  return <Schema data={{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Startseite", item: siteUrl + portfolioHref(lang, "home") },
      { "@type": "ListItem", position: 2, name: copy[route][lang][0] },
    ],
  }} />;
}

export function CheckSchema({ lang }: { lang: Language }) {
  return <Schema data={{
    "@type": "WebApplication",
    name: copy.check[lang][0],
    description: copy.check[lang][1],
    url: siteUrl + portfolioHref(lang, "check"),
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    provider: { "@type": "Person", name: siteConfig.name, url: siteUrl },
  }} />;
}

export const fitnessFaq = {
  de: [
    ["Was kostet der Website-Check?", "Der Website-Check ist kostenlos."],
    ["Muss ich danach etwas kaufen?", "Sie bekommen den Bericht und entscheiden selbst, ob und wie Sie die Hinweise nutzen."],
    ["Was passiert mit meinen Daten?", "Website-Adresse und E-Mail brauche ich für den Bericht. Details zur Verarbeitung stehen in der Datenschutzerklärung."],
  ],
  en: [
    ["How much does the check cost?", "The website check is free."],
    ["Do I have to buy anything afterwards?", "You receive the report and decide how you’d like to use the suggestions."],
    ["What happens to my details?", "I use your website address and email to send the report. The privacy policy explains how your details are handled."],
  ],
} as const;

export function FaqSchema({ items }: { items: readonly (readonly [string, string])[] }) {
  return <Schema data={{
    "@type": "FAQPage",
    mainEntity: items.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  }} />;
}
