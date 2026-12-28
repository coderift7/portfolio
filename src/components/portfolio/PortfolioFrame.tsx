import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PortfolioControls, CookieSettings } from "./PortfolioControls";
import { portfolioHref, type Language, type PortfolioRoute } from "./routes";
import { products, productHref } from "./products";
import { InquiryProvider } from "./Inquiries";
import { GalleryProvider } from "./Gallery";
import "./portfolio.css";

export default function PortfolioFrame({
  lang,
  route,
  children,
  className = "",
}: {
  lang: Language;
  route: PortfolioRoute;
  children: React.ReactNode;
  className?: string;
}) {
  const en = lang === "en";
  const home = portfolioHref(lang, "home");
  const check = portfolioHref(lang, "check");
  const fitness = portfolioHref(lang, "fitness");

  return (
    <div className={`portfolio ${route} ${className}`.trim()}>
      <InquiryProvider lang={lang}>
        <GalleryProvider lang={lang}>
          <a className="skip" href="#main">{en ? "Skip to content" : "Zum Inhalt"}</a>
          <PortfolioControls lang={lang} route={route} />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer>
            <div className="wrap foot-products">
              <strong>{en ? "My products" : "Eigene Produkte"}</strong>
              <nav aria-label={en ? "Product websites" : "Produktseiten"}>
                {products.map((product) => (
                  <a key={product.domain} href={productHref(product, lang)} rel="noreferrer">
                    {product.name} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                ))}
              </nav>
            </div>
            <div className="wrap">
              <strong>© {new Date().getFullYear()} {siteConfig.name}</strong>
              <noscript><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></noscript>
              <nav aria-label={en ? "Footer navigation" : "Fußnavigation"}>
                <a href={home}>{en ? "Home" : "Startseite"}</a>
                <a href={portfolioHref(lang, "story")}>{en ? "About me" : "Über mich"}</a>
                <a href={fitness}>{en ? "For trainers" : "Für Trainer"}</a>
                <a href={check}>{en ? "Free website check" : "Kostenloser Website-Check"}</a>
                <a href={siteConfig.briefingUrl} target="_blank" rel="noopener noreferrer">{en ? "Project brief (German)" : "Briefing"}</a>
                <Link href="/blog/" prefetch={false}>{en ? "Blog (German)" : "Blog"}</Link>
                <a href="/zeitfresser-check/">{en ? "Time-saving check (German)" : "Zeitfresser-Check"}</a>
              </nav>
            </div>
            <div className="wrap foot-legal">
              <nav aria-label={en ? "Legal information" : "Rechtliche Informationen"}>
                <a href={en ? "/en/impressum/" : "/impressum/"}>{en ? "Legal notice" : "Impressum"}</a>
                <a href="/datenschutz/">{en ? "Privacy policy (German)" : "Datenschutz"}</a>
                <a href="/agb/">{en ? "Terms (German)" : "AGB"}</a>
                <CookieSettings lang={lang} />
              </nav>
              <nav aria-label={en ? "Michael Höger on social media" : "Michael Höger in sozialen Medien"}>
                <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              </nav>
            </div>
          </footer>
        </GalleryProvider>
      </InquiryProvider>
    </div>
  );
}
