import Image from "next/image";
import { ArrowUpRight, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";
import ProvenExpertSeal from "@/components/ProvenExpertSeal";
import { Exhibit, BodyProcess, Farm } from "./Gallery";
import { InquiryButton } from "./Inquiries";
import PortfolioFrame from "./PortfolioFrame";
import { portfolioHref, type Language } from "./routes";
import { productHref, products } from "./products";
import { inquiryTopics, services } from "./services";
import { CheckDetails, CheckSection } from "./WebsiteCheck";
import { HomeSchema, BreadcrumbSchema, FaqSchema, fitnessFaq } from "./seo";

const imageRoot = "/images/portfolio/";
const logos = {
  "trainerfinden-logo.svg": [180, 39],
  "kinevato-logo.webp": [550, 183],
  "gymatlas.png": [128, 128],
  "athlevato-ink.svg": [181, 26],
} as const;

export default function HomePages({ lang, fitness = false }: { lang: Language; fitness?: boolean }) {
  const en = lang === "en";
  const fitnessLink = portfolioHref(lang, "fitness");

  return (
    <PortfolioFrame lang={lang} route={fitness ? "fitness" : "home"}>
      {fitness ? (
        <>
          <BreadcrumbSchema lang={lang} route="fitness" />
          <FaqSchema items={fitnessFaq[lang]} />
        </>
      ) : <HomeSchema lang={lang} />}
      <section className="hero wrap">
        <div className="copy">
          <div className="person">
            <Image className="headshot" src="/images/michael-hero.webp" alt="Michael Höger" width={72} height={72} loading="eager" />
            <a href={`${fitness ? portfolioHref(lang, "home") : ""}#ueber-mich`}>
              <b>Michael Höger</b><span>{en ? "Web design in Limburg" : "Webdesign aus Limburg"}</span>
            </a>
          </div>
          {fitness ? (
            <h1>{en ? "From finding a workout to booking a consultation" : "Vom Trainingsangebot zum ersten Gespräch"}</h1>
          ) : (
            <h1>{en ? "What should your customers be able to do on your website?" : <>Was sollen Ihre <br />Kunden auf Ihrer <br />Website erledigen <br />können?</>}</h1>
          )}
          <p>
            {fitness
              ? (en ? "You can get started without a website. See how Body Process helps clients explore training options, check prices and get in touch on their phones." : "Auch ohne eigene Website können Sie direkt starten. Body Process zeigt, wie Kunden am Handy Training, Preise und Kontakt finden.")
              : (en ? "Book an appointment or request a quote? I design websites that make it easy for customers to get in touch." : "Termin oder Angebot anfragen? Ich gestalte den Weg von der ersten Frage bis zur Nachricht in Ihrem Postfach.")}
          </p>
          <div className="actions">
            <InquiryButton topic={fitness ? "fitness" : "general"}>{inquiryTopics[fitness ? "fitness" : "general"][lang][0]}</InquiryButton>
            {fitness ? <a href="#check">{en ? "Get a free check of my website" : "Vorhandene Website kostenlos prüfen"}</a> : <a href="#beispiel">{en ? "View example" : "Beispiel ansehen"}</a>}
          </div>
        </div>
        <Exhibit lang={lang} />
      </section>
      {fitness ? (
        <>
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
        </>
      ) : (
        <>
          <div id="projekte">
            <BodyProcess lang={lang} fitness={false} />
            <Farm lang={lang} />
            <MoreWork lang={lang} />
          </div>
          <ProvenExpertSeal lang={lang} />
          <section className="products" id="produkte">
            <div className="wrap">
              <h2>{en ? "My products" : "Eigene Produkte"}</h2>
              <div className="product-list">
                {products.map((product) => {
                  const [width, height] = logos[product.logo as keyof typeof logos];
                  const gymatlas = product.name === "Gymatlas";
                  return (
                    <div className="product-entry" key={product.domain}>
                      <a className="product" href={productHref(product, lang)} rel="noreferrer">
                        <span className="product-logo">
                          <Image src={imageRoot + product.logo} alt={gymatlas ? "" : product.name} width={width} height={height} />
                          {gymatlas && product.name}
                        </span>
                        <span>{product[lang]}</span><ArrowUpRight aria-hidden="true" size={18} />
                      </a>
                      <a className="instagram" href={`https://www.instagram.com/${product.instagram}/`} aria-label={`Instagram @${product.instagram}`} rel="noreferrer">
                        <Instagram size={19} aria-hidden="true" /><span>Instagram <b>@{product.instagram}</b></span>
                      </a>
                    </div>
                  );
                })}
              </div>
              <div className="idea">
                <h3>{en ? "Have an idea for a website or an app?" : "Sie haben selbst eine Idee für eine Website oder eine App?"}</h3>
                <InquiryButton>{inquiryTopics.general[lang][0]}</InquiryButton>
              </div>
            </div>
          </section>
          <section className="wrap after services" id="leistungen">
            <div>
              <h2>{en ? "What do you have in mind?" : "Was möchten Sie angehen?"}</h2>
              <p>{en ? "I can build your website and keep it up to date. I also create ready-to-publish posts and short videos for your social media channels." : "Ich gestalte Ihre Website und halte sie auf Wunsch aktuell. Für Ihre Social-Media-Kanäle erstelle ich auch fertige Beiträge und kurze Videos, die Sie direkt veröffentlichen können."}</p>
              <p>{en ? "We’ll agree on the scope, price and timing together." : "Umfang, Preis und Termin stimmen wir individuell ab."}</p>
            </div>
            <div>
              {services.map((topic) => <InquiryButton key={topic} topic={topic} className="service">{inquiryTopics[topic][lang][0]}</InquiryButton>)}
              <a href={fitnessLink}>{en ? "Websites for trainers" : "Website für Trainer"} <ArrowUpRight aria-hidden="true" size={18} /></a>
            </div>
          </section>
          <About lang={lang} />
          <CheckSection lang={lang} />
          <section className="wrap portfolio-contact" id="kontakt">
            <h2>{en ? "Get in touch" : "Kontakt"}</h2>
            <ul className="contact-methods" role="list">
              <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>{siteConfig.phone}</a></li>
              <li><a href="https://cal.hoeger.dev/michael/kennenlernen" rel="noreferrer">{en ? "Book an introduction" : "Kennenlernen buchen"}</a></li>
              <li><a href="https://wa.me/491629255254" rel="noreferrer">WhatsApp</a></li>
            </ul>
            <InquiryButton>{en ? "Open the enquiry form" : "Anfrageformular öffnen"}</InquiryButton>
          </section>
          <section className="wrap common-questions" id="faq">
            <h2>{en ? "Frequently asked questions" : "Häufige Fragen"}</h2>
            <details><summary>{en ? "How much will my website cost?" : "Was kostet meine Website?"}</summary><p>{en ? "I’ll put together a quote once we’ve discussed what you need." : "Ich erstelle Ihnen ein individuelles Angebot, sobald wir den Umfang besprochen haben."}</p></details>
            <details><summary>{en ? "Can I ask you to update an existing site?" : "Kann ich eine bestehende Website überarbeiten lassen?"}</summary><p>{en ? "Yes. Send me the page address and describe what you’d like to change." : "Ja. Schicken Sie mir die Seitenadresse und beschreiben Sie die gewünschte Änderung."}</p></details>
          </section>
        </>
      )}
    </PortfolioFrame>
  );
}

function About({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <section className="wrap about" id="ueber-mich" aria-labelledby="about-heading">
      <div className="about-row">
        <div>
          <h2 id="about-heading">{en ? "About me" : "Über mich"}</h2>
          <p>{en
            ? "Hi, I’m Michael. I’m from Limburg an der Lahn, Germany, and I build websites and apps. I got into web design to earn some extra money on the side. What excites me most today is using AI to bring my own ideas to life."
            : "Hallo, ich bin Michael. Ich komme aus Limburg an der Lahn und entwickle Websites und Apps. Zum Webdesign kam ich, weil ich mir nebenbei etwas verdienen wollte. Was mich heute besonders begeistert, ist, wie ich mit KI eigene Ideen umsetzen kann."}</p>
          <p>{en
            ? "I’ve been training since I was 16. Sometimes I take a few weeks off, sometimes a few months. But I always come back to it. That’s exactly what I want to make easier for others. Kinevato is part of that idea."
            : "Ich trainiere, seit ich 16 bin. Manchmal pausiere ich ein paar Wochen, manchmal auch Monate. Aber ich fange immer wieder an. Genau das möchte ich auch anderen leichter machen. Kinevato ist ein Teil dieser Idee."}</p>
        </div>
        <figure>
          <Image
            src={imageRoot + "limburg-lahn.jpg"}
            width={960}
            height={720}
            alt={en ? "Limburg Cathedral and Erbacher Hof from the Old Lahn Bridge" : "Limburger Dom und Erbacher Hof von der Alten Lahnbrücke"}
          />
          <figcaption className="image-attribution">
            <a href="https://commons.wikimedia.org/wiki/File:Limburger_Dom_and_Erbacher_Hof_seen_from_Alte_Lahnbr%C3%BCcke_in_Limburg_an_der_Lahn.jpg" lang="en" rel="noreferrer">Limburger Dom and Erbacher Hof seen from Alte Lahnbrücke in Limburg an der Lahn</a>
            {" · © CaStein · Wikimedia Commons · "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="noreferrer">CC BY-SA 3.0</a>
          </figcaption>
        </figure>
      </div>
      <div className="about-row about-music">
        <div>
          <p>{en
            ? "And then there’s music. My first drum kit was in my parents’ kitchen. I was about four, and all I needed were a few pots and two wooden spoons. Later I learned to read music and play the clarinet. When I was about twelve or thirteen, I played in the local band, Musikverein Polch e. V."
            : "Und dann ist da noch die Musik. Mein erstes Schlagzeug stand in der Küche meiner Eltern. Ich war ungefähr vier und brauchte dafür nur ein paar Töpfe und zwei Kochlöffel. Später lernte ich Noten lesen und Klarinette spielen. Mit etwa zwölf oder dreizehn spielte ich im Musikverein Polch e. V."}</p>
          <InquiryButton>{en ? "Get in touch" : "Kontakt aufnehmen"}</InquiryButton>
        </div>
        <figure>
          <Image
            src={imageRoot + "orchester-hoeger-farbe.webp"}
            width={996}
            height={1579}
            alt={en ? "Four women from the H. Höger family orchestra with two violins and a cello" : "Vier Musikerinnen des Familienorchesters Höger mit zwei Geigen und einem Cello"}
            loading="lazy"
          />
          <figcaption>
            {en ? "H. Höger family salon orchestra, circa 1910 · Family archive" : "Salon-Damen-Orchester Familie H. Höger, um 1910 · Familienarchiv"}
            <span className="photo-note">
              {en ? "Restored and colourised with AI" : "Mit KI restauriert und koloriert"}
              {" · "}
              <a href={imageRoot + "orchester-hoeger.jpg"} target="_blank" rel="noopener noreferrer">
                {en ? "View original" : "Original ansehen"}
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function MoreWork({ lang }: { lang: Language }) {
  const en = lang === "en";
  const demos = [
    { name: "HEBELWERK – Personal Trainer", path: "hantel", width: 1440, height: 900 },
    { name: "Café Morgenlicht", path: "cafe", width: 1440, height: 900 },
  ];
  return (
    <section className="wrap more-work" aria-labelledby="more-work-heading">
      <h2 id="more-work-heading">{en ? "More examples" : "Weitere Arbeitsproben"}</h2>
      <div className="detail-grid">
        {demos.map((demo) => (
          <article key={demo.path}>
            <h3>{demo.name}</h3>
            <span>Demo</span>
            <figure>
              <a href={`/demo/${demo.path}/${en && demo.path === "hantel" ? "?lang=en" : ""}`} target="_blank" rel="noopener noreferrer" aria-label={`${en ? "Open demo" : "Demo öffnen"}: ${demo.name}`}>
                <Image src={`/images/${demo.path === "cafe" ? "cafe-morgenlicht" : demo.path}-desktop.webp`} alt={demo.name} width={demo.width} height={demo.height} />
              </a>
            </figure>
          </article>
        ))}
      </div>
    </section>
  );
}
