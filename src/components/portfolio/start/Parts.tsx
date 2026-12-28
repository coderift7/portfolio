"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { InquiryButton } from "../Inquiries";
import { carePrices, copy, euro, priceMatrix } from "./copy";
import { useStart } from "./StartState";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts to the new amount. Screen readers get the final value straight away. */
function useCount(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    let raf = 0;
    const t0 = performance.now(), quick = calm();
    const step = (now: number) => {
      const t = quick ? 1 : Math.min(1, Math.max(0, (now - t0) / 450));
      from.current = Math.round(start + (target - start) * t * t * (3 - 2 * t));
      setShown(from.current);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

export function Price() {
  const { lang, site, care, choose, quotePrefill } = useStart();
  const t = copy[lang];
  const target = priceMatrix[site][care];
  const shown = useCount(target);
  const monthly = care ? `+ ${euro(carePrices[care], lang)}` : "";
  return (
    <div className="rechner">
      <form onSubmit={(event) => event.preventDefault()}>
        <fieldset>
          <legend>{t.priceSite}</legend>
          <div className="pakete" id="pakete">
            {t.packages.map(([name, scope], i) => (
              <label key={name}><input type="radio" name="paket" checked={site === i} onChange={() => choose(i, care)} /><span><b>{name}</b>{scope}</span></label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t.priceCare}</legend>
          <div className="wahl hell" id="pflege">
            {t.care.map(([name], i) => (
              <label key={name}><input type="radio" name="pflege" checked={care === i} onChange={() => choose(site, i)} /><span>{name}</span></label>
            ))}
          </div>
          <p id="pflegetext">{t.care[care][1]}</p>
        </fieldset>
      </form>
      <div className="bon">
        <p className="sr-only" aria-live="polite">{`${t.packages[site][0]}: ${euro(target, lang)} ${t.once}${monthly && `, ${monthly} ${t.monthly}`}`}</p>
        <p className="gross" id="einmal" aria-hidden="true">{euro(shown, lang)}</p>
        <p aria-hidden="true">{t.once}</p>
        {monthly && <p className="gross zwei" id="monat" aria-hidden="true">{monthly} <small>{t.monthly}</small></p>}
        <ul id="drin">{t.packages[site][2].map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="klein">{t.priceNote}</p>
        <InquiryButton topic="web" className="taste" prefill={quotePrefill}>{t.priceButton}</InquiryButton>
      </div>
    </div>
  );
}

export function Quote() {
  const { lang, quotePrefill } = useStart();
  const t = copy[lang];
  return (
    <div className="rechner angebot">
      <div>
        <p>{t.quote}</p>
        <InquiryButton topic="web" className="taste" prefill={quotePrefill}>{t.quoteButton}</InquiryButton>
      </div>
      <div className="bon">
        <h3>{t.fix}</h3>
        <p className="gross">{t.fixPrice}</p>
        <p className="klein">{t.fixNote}</p>
        <InquiryButton topic="fix" className="taste">{t.fixButton}</InquiryButton>
      </div>
    </div>
  );
}

export function ContactActions() {
  const { lang, name, message, prefill } = useStart();
  const t = copy[lang];
  return (
    <>
      <p id="stand">{name.trim() ? t.contactNamed(name.trim()) : t.contactText}</p>
      <div className="tasten">
        <InquiryButton topic="web" className="taste" prefill={prefill}>{t.form}</InquiryButton>
        <a className="taste hell" href={`https://wa.me/491629255254?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
      <p className="direkt">
        <a href={`tel:${siteConfig.phone.replaceAll(" ", "")}`}>{siteConfig.phone}</a>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <a href="https://cal.hoeger.dev/michael/kennenlernen" target="_blank" rel="noopener noreferrer">{t.book}</a>
      </p>
    </>
  );
}

/** The lines of the logo run down the margin and reach every heading marked with data-knoten. */
export function Strand() {
  const svg = useRef<SVGSVGElement>(null);
  const [shape, setShape] = useState<{ w: number; h: number; d: string; knots: { y: number; hex: string; x: number; r: number; branch: string; end: number }[] }>();
  const [y, setY] = useState(0);

  useEffect(() => {
    const parent = svg.current!.parentElement!;
    const build = () => {
      const small = innerWidth < 860, w = parent.clientWidth, h = parent.clientHeight, top = parent.getBoundingClientRect();
      const x = small ? 11 : Math.max(26, w * 0.03), r = small ? 7 : 15;
      let d = `M${x} 0`;
      const knots = [...parent.querySelectorAll("[data-knoten]")].map((heading) => {
        const box = heading.getBoundingClientRect();
        const ky = box.top - top.top + (small ? 20 : 34), end = box.left - top.left - 34, gap = end - x;
        const hex = "M" + Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3 - Math.PI / 2; return `${(x + Math.cos(a) * r).toFixed(1)} ${(ky + Math.sin(a) * r).toFixed(1)}`; }).join("L") + "Z";
        d += `V${ky - r}M${x} ${ky + r}`;
        const by = ky + r / 2 + 15;
        return { y: ky, hex, x, r: small ? 2.6 : 5, end, branch: !small && gap > 60 && gap < 420 ? `M${x + r * 0.87} ${ky + r / 2}L${x + r * 0.87 + 26} ${by}H${end}` : "" };
      });
      setShape({ w, h, d: `${d}V${h}`, knots });
    };
    const follow = () => setY(calm() ? Infinity : innerHeight * 0.72 - parent.getBoundingClientRect().top);
    const size = new ResizeObserver(() => { build(); follow(); });
    size.observe(parent);
    addEventListener("scroll", follow, { passive: true });
    return () => { size.disconnect(); removeEventListener("scroll", follow); };
  }, []);

  return (
    <svg id="strang" ref={svg} aria-hidden="true" viewBox={shape && `0 0 ${shape.w} ${shape.h}`}>
      {shape && <>
        <path className="grund" d={shape.d} />
        <path className="lauf" d={shape.d} style={{ clipPath: `inset(0 0 ${Math.max(0, shape.h - Math.max(0, y))}px 0)` }} />
        {shape.knots.map((knot) => (
          <g key={knot.y} className={knot.y < y ? "kn an" : "kn"}>
            <path className="hx" d={knot.hex} /><circle cx={knot.x} cy={knot.y} r={knot.r} />
            {knot.branch && <><path className="ast" d={knot.branch} /><circle cx={knot.end + 4} cy={knot.y + 22.5} r="5" /></>}
          </g>
        ))}
      </>}
    </svg>
  );
}
