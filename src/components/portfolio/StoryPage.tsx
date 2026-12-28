import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InquiryButton } from "./Inquiries";
import PortfolioFrame from "./PortfolioFrame";
import { kinevato, productHref } from "./products";
import type { Language } from "./routes";
import { shellClass } from "./start/fonts";
import "./start/shell.css";

const imageRoot = "/images/portfolio/";

export default function StoryPage({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <PortfolioFrame lang={lang} route="story" className={shellClass}>
      <section className="wrap about" id="ueber-mich" aria-labelledby="about-heading">
        <div className="about-intro">
          <div>
            <div className="about-heading">
              <Image src="/images/michael-hero.webp" alt="Michael Höger" width={112} height={112} />
              <h1 id="about-heading">{en ? "About me" : "Über mich"}</h1>
            </div>
            <p>{en
              ? "Hi, I’m Michael. I first saw the light of day in Koblenz, Germany, in 1974. These days I live in Limburg an der Lahn with my wife, Lina."
              : "Hallo, ich bin Michael und habe im Jahre 1974 in Koblenz das Licht der Welt erblickt. Heute bin ich mit meiner Frau Lina in Limburg an der Lahn zu Hause."}</p>
          </div>
          <figure className="about-memories">
            <Image
              className="about-river"
              loading="eager"
              fetchPriority="high"
              src={imageRoot + "limburg-lahn.jpg"}
              width={960}
              height={720}
              alt={en ? "Limburg Cathedral and Erbacher Hof from the Old Lahn Bridge" : "Limburger Dom und Erbacher Hof von der Alten Lahnbrücke"}
            />
            <Image
              className="about-couple"
              loading="eager"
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
            <h2>{en ? "My first drum kit" : "Mein erstes Schlagzeug"}</h2>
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
            <h2>{en ? "Starting again" : "Immer wieder anfangen"}</h2>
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
                  width={550}
                  height={184}
                />
              </a>
              {en ? " to make it easier for other people to get back into exercise, too." : " auch anderen leichter machen."}
            </p>
          </div>
        </div>
        <div className="about-tech">
          <h2>{en ? "A little science fiction" : "Ein bisschen Science-Fiction"}</h2>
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
            <h2>{en ? "Down by the water" : "Am liebsten am Wasser"}</h2>
            <p>{en
            ? "When I need a break from the screen or the gym, I head outdoors. Sometimes I go for a walk around Lake Herthasee. My favourite place to walk is along the banks of the Lahn in Balduinstein."
            : "So gern ich am Rechner sitze oder im Fitnessstudio trainiere, zum Abschalten zieht es mich nach draußen. Dann drehe ich zum Beispiel eine Runde um den Herthasee. Am liebsten gehe ich in Balduinstein am Ufer der Lahn entlang."}</p>
          </div>
          <figure>
            <div className="walk-photos">
              <Image src={imageRoot + "balduinstein-lahn.jpg"} width={960} height={720} alt={en ? "The Lahn in Balduinstein, with Schaumburg Castle on the wooded hill" : "Die Lahn in Balduinstein mit der Schaumburg auf dem bewaldeten Hang"} />
              <Image src={imageRoot + "see-am-ufer.webp"} width={1000} height={750} alt={en ? "Autumn colours on Lake Herthasee, framed by branches" : "Herbstfarben am Herthasee, eingerahmt von Zweigen"} />
              <Image src={imageRoot + "uferweg.webp"} width={900} height={1200} alt={en ? "A sunlit path beneath the trees by the water" : "Ein sonniger Weg unter Bäumen am Wasser"} />
              <Image src={imageRoot + "see-spiegelung.webp"} width={1280} height={961} alt={en ? "Trees reflected in the still blue lake" : "Bäume spiegeln sich im stillen blauen Wasser"} />
              <Image src={imageRoot + "wintersonne.webp"} width={1000} height={563} alt={en ? "Winter sunlight falling through the trees onto the snow" : "Wintersonne fällt durch die Bäume auf den verschneiten Waldboden"} />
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
    </PortfolioFrame>
  );
}
