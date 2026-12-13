import Image from "next/image";
import hebelwerkDesktop from "../../../public/images/hantel-desktop.webp";
import hebelwerkMobile from "../../../public/images/hantel-mobile.webp";
import cafeDesktop from "../../../public/images/cafe-morgenlicht-desktop.webp";
import cafeMobile from "../../../public/images/cafe-morgenlicht-mobile.webp";
import { ArrowUpRight, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";
import ProvenExpertSeal from "@/components/ProvenExpertSeal";
import { Exhibit, BodyProcess, Farm } from "./Gallery";
import { InquiryButton } from "./Inquiries";
import PortfolioFrame from "./PortfolioFrame";
import { portfolioHref, type Language } from "./routes";
import { kinevato, productHref, products } from "./products";
import { inquiryTopics, services } from "./services";
import { CheckDetails, CheckSection } from "./WebsiteCheck";
import { HomeSchema, BreadcrumbSchema, FaqSchema, fitnessFaq } from "./seo";

const imageRoot = "/images/portfolio/";
const logos = {
  "trainerfinden-logo.svg": [180, 39],
  "kinevato-logo.webp": [550, 184],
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
              <a href="#website-check">{en ? "Free website check" : "Kostenloser Website-Check"} <ArrowUpRight aria-hidden="true" size={18} /></a>
              <a href={fitnessLink}>{en ? "Websites for trainers" : "Website für Trainer"} <ArrowUpRight aria-hidden="true" size={18} /></a>
            </div>
          </section>
          <CheckSection lang={lang} />
          <About lang={lang} />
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
      <div className="about-intro">
        <div>
          <div className="about-heading">
            <Image src="/images/michael-hero.webp" alt="Michael Höger" width={112} height={112} />
            <h2 id="about-heading">{en ? "About me" : "Über mich"}</h2>
          </div>
          <p>{en
            ? "Hi, I’m Michael. I first saw the light of day in Koblenz, Germany, in 1974. These days I live in Limburg an der Lahn with my wife, Lina."
            : "Hallo, ich bin Michael und habe im Jahre 1974 in Koblenz das Licht der Welt erblickt. Heute bin ich mit meiner Frau Lina in Limburg an der Lahn zu Hause."}</p>
        </div>
        <figure className="about-memories">
          <Image
            className="about-river"
            src={imageRoot + "limburg-lahn.jpg"}
            width={960}
            height={720}
            alt={en ? "Limburg Cathedral and Erbacher Hof from the Old Lahn Bridge" : "Limburger Dom und Erbacher Hof von der Alten Lahnbrücke"}
          />
          <Image
            className="about-couple"
            src={imageRoot + "duenen.webp"}
            width={1280}
            height={960}
            alt={en ? "Lina and Michael together in the dunes" : "Lina und Michael in den Dünen"}
          />
          <figcaption className="image-attribution">
            <a href="https://commons.wikimedia.org/wiki/File:Limburger_Dom_and_Erbacher_Hof_seen_from_Alte_Lahnbr%C3%BCcke_in_Limburg_an_der_Lahn.jpg" rel="noreferrer">{en ? "Limburg Cathedral from the Old Lahn Bridge" : "Limburger Dom von der Alten Lahnbrücke"}</a>
            {" · © CaStein · Wikimedia Commons · "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" rel="noreferrer">CC BY-SA 3.0</a>
          </figcaption>
        </figure>
      </div>
      <div className="about-music">
        <div>
          <h3>{en ? "My first drum kit" : "Mein erstes Schlagzeug"}</h3>
          <p>{en
            ? "Music was my first love. When I was about four, I pulled the pots out of my parents’ kitchen cupboard, grabbed two wooden spoons and had myself a drum kit. I’ll have to ask my mum whether my parents were quite as thrilled as I was."
            : "Meine erste große Leidenschaft war die Musik. Mit ungefähr vier Jahren holte ich die Töpfe aus dem Küchenschrank meiner Eltern, schnappte mir zwei Kochlöffel und schon hatte ich mein erstes Schlagzeug. Ob meine Eltern meine Begeisterung damals geteilt haben, müsste ich meine Mutter noch einmal fragen."}</p>
          <p>{en
            ? "Later I learned to read music and play the clarinet. When I was twelve or thirteen, I played in the local band, Musikverein Polch e. V. Music ran in the family long before I came along. One of my most treasured possessions is a postcard of the Höger family’s all-female salon orchestra from around 1910."
            : "Später lernte ich Noten lesen und Klarinette spielen. Mit zwölf oder dreizehn spielte ich dann im Musikverein Polch e. V. Dass die Musik bei uns in der Familie schon lange vor mir eine Rolle spielte, zeigt eine Postkarte, die mir besonders am Herzen liegt. Sie zeigt das Salon-Damen-Orchester der Familie Höger um 1910."}</p>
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
        <div className="about-training">
          <h3>{en ? "Starting again" : "Immer wieder anfangen"}</h3>
          <p>{en
            ? "I started going to the gym at 16. Strength training and cardio have been part of my life ever since. I’d be stretching the truth if I said I’d trained consistently all those years. Sometimes I took a few weeks off, sometimes a few months. But I always went back."
            : "Mit 16 kam das Fitnessstudio dazu. Seitdem gehören Krafttraining und Cardio zu meinem Leben. Wenn ich jetzt behaupten würde, ich hätte all die Jahre durchgehend trainiert, müsste ich allerdings ein bisschen schummeln. Manchmal waren es ein paar Wochen Pause, manchmal auch ein paar Monate. Aber ich habe immer wieder angefangen."}</p>
          <p>
            {en ? "I’m building " : "Genau diesen Wiedereinstieg möchte ich mit\u00a0"}
            <a className="kinevato-link" href={productHref(kinevato, lang)} rel="noreferrer">
              <Image
                className="kinevato-wordmark"
                src={imageRoot + kinevato.logo}
                alt={kinevato.name}
                width={logos[kinevato.logo][0]}
                height={logos[kinevato.logo][1]}
              />
            </a>
            {en ? " to make it easier for other people to get back into exercise, too." : " auch anderen leichter machen."}
          </p>
        </div>
      </div>
      <div className="about-tech">
        <h3>{en ? "A little science fiction" : "Ein bisschen Science-Fiction"}</h3>
        <p>{en
            ? "As a Star Trek fan, I’m still waiting for someone to invent the transporter. In the meantime, I’ve been exploring a technology that sounded like science fiction to me just a few years ago. Since autumn 2022, I’ve been experimenting with artificial intelligence. My two AI assistants are called Q and Doc. If you know Star Trek, you’ll know why."
            : "Als Star-Trek-Fan warte ich bis heute darauf, dass endlich jemand das Beamen erfindet. Bis es so weit ist, beschäftige ich mich mit einer Technik, die für mich vor ein paar Jahren selbst noch nach Science-Fiction klang. Seit dem Herbst 2022 probiere ich aus, was ich mit künstlicher Intelligenz alles machen kann. Meine beiden KI-Assistenten heißen übrigens Q und Doc. Wer Star Trek kennt, weiß jetzt auch, warum."}</p>
        <div className="about-assistants" id="q-und-doc" role="group" aria-label={en ? "My AI assistants" : "Meine KI-Assistenten"}>
            <div>
              <Image src={imageRoot + "q-doc-portraits.webp"} width={1774} height={887} alt={en ? "Q from Star Trek" : "Q aus Star Trek"} />
              <strong>Codex {en ? "aka" : "alias"} Q</strong>
            </div>
            <div>
              <Image src={imageRoot + "q-doc-portraits.webp"} width={1774} height={887} alt={en ? "The Doctor from Star Trek: Voyager" : "Der Doktor aus Star Trek: Voyager"} />
              <strong>Claude Code {en ? "aka" : "alias"} Doc</strong>
            </div>
            <small>{en ? "AI-generated portraits of the Star Trek characters" : "KI-generierte Porträts der Star-Trek-Figuren"}</small>
          </div>
        <p>{en
            ? "Today I run a part-time business building websites and apps. My favourite moment is showing someone what their idea looks like on their own phone for the very first time."
            : "Heute entwickle ich im Nebengewerbe Websites und Apps. Am liebsten ist mir dabei der Moment, in dem ich jemandem zum ersten Mal zeigen kann, wie seine Idee auf dem eigenen Handy aussieht."}</p>
      </div>
      <div className="about-outdoors" id="lieblingsorte">
        <div className="walk-intro">
          <h3>{en ? "Down by the water" : "Am liebsten am Wasser"}</h3>
          <p>{en
          ? "When I need a break from the screen or the gym, I head outdoors. Sometimes I go for a walk around Lake Herthasee. My favourite place to walk is along the banks of the Lahn in Balduinstein."
          : "So gern ich am Rechner sitze oder im Fitnessstudio trainiere, zum Abschalten zieht es mich nach draußen. Dann drehe ich zum Beispiel eine Runde um den Herthasee. Am liebsten gehe ich in Balduinstein am Ufer der Lahn entlang."}</p>
        </div>
        <figure>
          <div className="walk-photos">
            <Image src={imageRoot + "balduinstein-lahn.jpg"} width={960} height={720} alt={en ? "The Lahn in Balduinstein, with Schaumburg Castle on the wooded hill" : "Die Lahn in Balduinstein mit der Schaumburg auf dem bewaldeten Hang"} />
            <Image src={imageRoot + "see-am-ufer.webp"} width={1600} height={1200} alt={en ? "Autumn colours on Lake Herthasee, framed by branches" : "Herbstfarben am Herthasee, eingerahmt von Zweigen"} />
            <Image src={imageRoot + "uferweg.webp"} width={1200} height={1600} alt={en ? "A sunlit path beneath the trees by the water" : "Ein sonniger Weg unter Bäumen am Wasser"} />
            <Image src={imageRoot + "see-spiegelung.webp"} width={1280} height={961} alt={en ? "Trees reflected in the still blue lake" : "Bäume spiegeln sich im stillen blauen Wasser"} />
            <Image src={imageRoot + "wintersonne.webp"} width={1280} height={721} alt={en ? "Winter sunlight falling through the trees onto the snow" : "Wintersonne fällt durch die Bäume auf den verschneiten Waldboden"} />
          </div>
          <figcaption className="image-attribution">
            <strong>{en ? "Along the Lahn in Balduinstein and around Lake Herthasee" : "An der Lahn in Balduinstein und am Herthasee"}</strong>
            <a href="https://commons.wikimedia.org/wiki/File:Balduinstein_Lahn_Schaumburg_2025a.jpg" rel="noreferrer">{en ? "View of Schaumburg Castle" : "Blick auf die Schaumburg"}</a>
            {" · © Whgler, Wikimedia Commons · "}<a href="https://creativecommons.org/licenses/by/4.0/" rel="noreferrer">CC BY 4.0</a>
            {en ? " (cropped for display) · Other photos from our family album" : " (Bildausschnitt) · Weitere Fotos aus unserem Familienalbum"}
          </figcaption>
        </figure>
        <InquiryButton>{en ? "Get in touch" : "Kontakt aufnehmen"}</InquiryButton>
      </div>
    </section>
  );
}

function MoreWork({ lang }: { lang: Language }) {
  const en = lang === "en";
  const demos = [
    { name: "HEBELWERK – Personal Trainer", path: "hantel", desktop: hebelwerkDesktop, mobile: hebelwerkMobile },
    { name: "Café Morgenlicht", path: "cafe", desktop: cafeDesktop, mobile: cafeMobile },
  ];
  return (
    <section className="wrap more-work" aria-labelledby="more-work-heading">
      <h2 id="more-work-heading">{en ? "More examples" : "Weitere Arbeitsproben"}</h2>
      <div className="detail-grid">
        {demos.map((demo) => (
          <article key={demo.path}>
            <h3 id={`title-${demo.path}`}>{demo.name}</h3>
            <a
              className="demo-preview"
              href={`/demo/${demo.path}/${en && demo.path === "hantel" ? "?lang=en" : ""}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="demo-devices" aria-hidden="true">
                <span className="demo-laptop">
                  <Image src={demo.desktop} alt={`${demo.name} – ${en ? "Laptop preview" : "Laptopansicht"}`} />
                </span>
                <span className="demo-phone">
                  <Image src={demo.mobile} alt={`${demo.name} – ${en ? "Mobile preview" : "Handyansicht"}`} />
                </span>
              </span>
              <span className="demo-open">
                {en ? "Open demo" : "Demo öffnen"}<span className="sr-only"> {demo.name} ({en ? "Laptop and mobile" : "Laptop und Handy"})</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
