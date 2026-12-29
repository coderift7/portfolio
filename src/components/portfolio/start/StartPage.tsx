import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ProvenExpertSeal from "@/components/ProvenExpertSeal";
import { InquiryButton } from "../Inquiries";
import MoreWork from "../MoreWork";
import PortfolioFrame from "../PortfolioFrame";
import { productHref, products } from "../products";
import { portfolioHref, type Language } from "../routes";
import { HomeSchema } from "../seo";
import { inquiryTopics, services } from "../services";
import { copy, draftHref, SHOW_PRICES } from "./copy";
import { shellClass } from "./fonts";
import { ContactActions, Price, Quote, Strand } from "./Parts";
import Stage from "./Stage";
import { StartProvider } from "./StartState";
import "./shell.css";
import "./start.css";

// Old links to sections that moved to the About page, then the example page:
const moved = (story: string) => `if(/^#(q-und-doc|lieblingsorte)$/.test(location.hash))location.replace("${story}"+location.hash);`;

// Puts the picture above the name field before the first paint; Stage keeps it there.
const placeExample = `(s=>{const f=document.getElementById("probe"),l=f.previousElementSibling,a=l.offsetTop+l.offsetHeight,b=f.offsetTop;s.setProperty("--y0",(a+b)/2+"px");s.setProperty("--w0",Math.min(innerWidth*.8,(b-a)*.83)/100)})(document.getElementById("stage").style)`;

// Slow phones show the form seconds before React is ready. Remember what is entered until Stage takes over.
const keepEntries = `(s=>{for(const t of["input","click"])document.addEventListener(t,e=>{const i=e.target;if(i.name==="art")s.trade=i.value;else if(i.id==="name")s.name=i.value},true)})(window.startEarly={})`;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function StartPage({ lang }: { lang: Language }) {
  const t = copy[lang];
  const draft = draftHref(lang);
  const faqs = draft ? [t.faqs[0], ...t.draft.faqs] : t.faqs;
  return (
    <PortfolioFrame lang={lang} route="home" className={shellClass}>
      <HomeSchema lang={lang} />
      <StartProvider lang={lang}>
        <div className="start">
          <script dangerouslySetInnerHTML={{ __html: keepEntries }} />
          <Stage />
          <script dangerouslySetInnerHTML={{ __html: moved(portfolioHref(lang, "story")) + placeExample }} />
          <div id="weg">
            <Strand />
            <section id="projekte" aria-labelledby="work-heading">
              <h2 id="work-heading" data-knoten>{t.work}</h2>
              <article className="werk hof">
                <a className="bild" href="https://aufmschaeferhof.de" tabIndex={-1} aria-hidden="true" {...external}>
                  <Image src="/images/schaeferhof-desktop.webp" width={1280} height={800} alt={t.farmAlt} loading="lazy" />
                  <Image className="handy" src="/images/schaeferhof-mobile.webp" width={390} height={844} alt="" loading="lazy" />
                </a>
                <div>
                  <h3>Auf’m Schäferhof</h3>
                  <div><p>{t.farm}</p><a className="weiter" href="https://aufmschaeferhof.de" {...external}>{t.farmLink}</a></div>
                </div>
              </article>
              <MoreWork lang={lang} title={t.demos} />
            </section>

            <section id="produkte" aria-labelledby="products-heading">
              <h2 id="products-heading" className="mittel" data-knoten>{t.products}</h2>
              <div className="reihe4">
                {products.map((product) => (
                  <div key={product.domain}>
                    <a href={productHref(product, lang)} rel="noreferrer">
                      <Image src={`/images/start/${product.name.toLowerCase()}.webp`} width={760} height={475} alt="" loading="lazy" />
                      <b>{product.name}</b><span>{t.productLines[product.name as keyof typeof t.productLines]}</span>
                    </a>
                    <a className="insta" href={`https://www.instagram.com/${product.instagram}/`} aria-label={`Instagram @${product.instagram}`} rel="noreferrer">@{product.instagram}</a>
                  </div>
                ))}
              </div>
            </section>

            <section id="leistungen" aria-labelledby="price-heading">
              <h2 id="price-heading" data-knoten>{t.price}</h2>
              {SHOW_PRICES ? <Price /> : <Quote />}
              <div className="auch">
                <h3>{t.more}</h3>
                <div>
                  {services.filter((topic) => topic !== "web").map((topic) => <InquiryButton key={topic} topic={topic} className="taste hell">{inquiryTopics[topic][lang][0]}</InquiryButton>)}
                  <a className="taste hell" href={portfolioHref(lang, "fitness")}>{t.trainers} <ArrowUpRight aria-hidden="true" size={20} /></a>
                  <a className="taste hell" href="#website-check">{t.check} <ArrowUpRight aria-hidden="true" size={20} /></a>
                </div>
              </div>
            </section>

            <section id="ablauf" aria-labelledby="steps-heading">
              <h2 id="steps-heading" data-knoten>{t.steps}</h2>
              <ol>{(draft ? t.draft.stepList : t.stepList).map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
              {draft && <a className="taste entwurf" href={draft}>{t.draft.button}</a>}
              <div className="fragen" id="faq" role="group" aria-label={t.faq}>
                {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
              </div>
            </section>

            <section id="ueber-mich" aria-labelledby="about-heading">
              <Image src="/images/michael-hero.webp" width={597} height={760} alt={t.aboutAlt} loading="lazy" />
              <div>
                <h2 id="about-heading" data-knoten>{t.about}</h2>
                <blockquote>{t.aboutQuote}</blockquote>
                <p>{t.aboutText}</p>
                <a className="weiter" href={portfolioHref(lang, "story")}>{t.aboutLink}</a>
              </div>
              <ProvenExpertSeal lang={lang} />
            </section>
          </div>

          <section id="kontakt" aria-labelledby="contact-heading">
            <div><h2 id="contact-heading">{t.contact}</h2><ContactActions /></div>
            <div className="check" id="website-check">
              <h3>{t.checkTitle}</h3>
              {draft && <><p>{t.draft.text}</p><a className="taste entwurf" href={draft}>{t.draft.button}</a></>}
              <p>{t.checkText}</p>
              <a className="taste hell" href={portfolioHref(lang, "check")}>{t.checkButton}</a>
            </div>
          </section>
        </div>
      </StartProvider>
    </PortfolioFrame>
  );
}
