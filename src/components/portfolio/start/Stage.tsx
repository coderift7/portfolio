"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { copy, draftHref, play, tradeIds, tradeLook, tradeText, type TradeId } from "./copy";
import { useStart } from "./StartState";

type Schau = {
  setArt: (art: string, now?: boolean) => void;
  size: () => void;
  render: (options: Record<string, number | boolean>) => boolean;
  tipp: () => void;
  warm: () => boolean;
  dispose: () => void;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const HEAD = 76; // height of the sticky page header
const SCENES = 3;

export default function Stage() {
  const { lang, name, setName, trade, setTrade } = useStart();
  const t = copy[lang];
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const scene = useRef<Schau | null>(null);
  const redraw = useRef<() => void>(() => {});
  const centre = useRef<() => void>(() => {});
  const latest = useRef(trade);
  const [live, setLive] = useState(false);
  const [counts, setCounts] = useState<Partial<Record<TradeId, number>>>({});
  const [sent, setSent] = useState(false);

  // Entries made before React was ready, collected by the inline script in StartPage.
  useEffect(() => {
    const early = (window as Window & { startEarly?: { name?: string; trade?: TradeId } }).startEarly;
    const typed = early?.name || form.current?.querySelector<HTMLInputElement>("#name")?.value;
    if (typed) setName(typed);
    if (early?.trade) setTrade(early.trade);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, right after hydration
  }, []);

  // The 3D part is loaded after the page itself. Without a capable graphics
  // chip the flat example page stays in place and works the same way.
  useEffect(() => {
    const canvasEl = canvas.current!, stageEl = stage.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const find = (selector: string) => stageEl.querySelector<HTMLElement>(selector)!;
    const pinned = find(".fest"), hero = find(".held"), scenes = [...stageEl.querySelectorAll<HTMLElement>(".szene")];
    const washes = [find(".w2"), find(".w3")];
    const abort = new AbortController();
    const { signal } = abort;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (run: () => void, ms: number) => timers.add(setTimeout(run, ms));
    let raf = 0, visible = true, last = 0, born = 0, turn = 0, speed = 0, held = false, travel = 0, x = 0, idle = 0, closed = false;
    let width = innerWidth, height = innerHeight;

    // On phones the object fills the gap between the lead and the form (same sum as the inline script in StartPage).
    let gap = { y: 0, w: 0 };
    const place = () => {
      const lead = find(".unter"), bottom = form.current!.offsetTop, top = lead.offsetTop + lead.offsetHeight;
      gap = { y: (top + bottom) / 2, w: Math.min(innerWidth * 0.8, (bottom - top) * 0.83) };
    };
    place();

    const next = () => { if (!raf) raf = requestAnimationFrame(frame); };
    // Waking up from rest: the time spent resting must not count as movement.
    const ask = () => { if (!raf) last = performance.now(); next(); };
    // Where the scenes begin and how long each one lasts, in scrolled pixels.
    const track = () => {
      const vh = pinned.clientHeight, length = vh * 0.95;
      return { vh, length, first: stageEl.offsetHeight - vh - SCENES * length };
    };
    function frame(now: number) {
      raf = 0;
      if (!visible) return;
      const elapsed = Math.max(0, now - last) / 1000;
      const dt = Math.min(0.05, elapsed || 0.016);
      last = now;
      const vw = innerWidth, small = vw < 860, { vh, length, first } = track();
      const scrolled = -stageEl.getBoundingClientRect().top;
      // Small screens may have to scroll before the whole form is in view.
      const need = Math.max(0, HEAD + hero.offsetHeight - innerHeight);
      const u = smooth(clamp((scrolled - need) / (first * 0.75)));
      // Real time, not frames: a push turns the object equally far on slow and fast devices and settles equally fast.
      const settle = Math.min(1, elapsed) * 60;
      // The object sways after loading and comes to rest within five seconds. After that it only reacts.
      const sway = calm || !scene.current ? 0 : 1 - smooth(clamp((now - born - 2800) / 1600));
      turn += speed * (1 - 0.93 ** settle) / 0.07;
      speed *= 0.93 ** settle;
      if (Math.abs(speed) < 0.0005) speed = 0;
      const turning = !calm && !held && !speed && Math.abs(Math.sin(turn)) > 0.002;
      if (turning) turn -= Math.sin(turn) * (1 - 0.988 ** settle);

      // The form fades before the object would run into it, then the scenes take turns on the same spot.
      const away = clamp((scrolled - need - first * 0.12) / (first * 0.36));
      hero.style.opacity = String(1 - away);
      hero.classList.toggle("weg", away === 1);
      scenes.forEach((el, i) => {
        const start = i ? first + i * length : Math.min(first, need + first * 0.5), end = first + (i + 1) * length - vh * 0.13, fade = vh * 0.08;
        const shown = clamp((scrolled - start) / fade) * (i === SCENES - 1 ? 1 : clamp((end - scrolled) / fade));
        el.style.opacity = shown.toFixed(3);
        el.classList.toggle("an", shown > 0);
      });

      const objectW = small ? Math.min(vw * 0.84, innerHeight * 0.385) : Math.min(vw * 0.5, vh * 0.98);
      const from = small
        ? { x: vw / 2, y: gap.y, w: gap.w }
        : { x: vw * 0.73, y: vh * 0.5, w: Math.min(vw * 0.44, vh * 0.86) };
      const to = { x: small ? vw / 2 : vw * 0.71, y: small ? HEAD + innerHeight * 0.19 : vh * 0.52, w: objectW };
      const x0 = mix(from.x, to.x, u), y0 = mix(from.y, to.y, u), w0 = mix(from.w, to.w, u);
      let spun = 0;
      // A new colour grows out of the hexagon behind the object while the object makes one full turn.
      washes.forEach((el, i) => {
        const k = clamp((scrolled - first - (i + 1) * length + vh * 0.19) / (vh * 0.23)), e = calm ? Math.round(k) : smooth(k);
        spun += calm ? 0 : e;
        const r = e * Math.hypot(vw, vh) * 1.2, a = r * 0.866, h = r / 2;
        el.style.clipPath = e === 1 ? "none" : `polygon(${[[0, -r], [a, -h], [a, h], [0, r], [-a, h], [-a, -h]].map(([dx, dy]) => `${(x0 + dx).toFixed(1)}px ${(y0 + dy).toFixed(1)}px`).join(",")})`;
      });
      stageEl.style.setProperty("--x", `${x0.toFixed(1)}px`);
      stageEl.style.setProperty("--y", `${y0.toFixed(1)}px`);
      stageEl.style.setProperty("--w", (w0 / 100).toFixed(3));

      const drift = calm ? 0 : clamp((scrolled - first) / (SCENES * length)) * 0.5;
      const more = scene.current?.render({
        dt: calm ? dt : Math.min(0.2, elapsed || 0.016), x: x0 / canvasEl.clientWidth, y: y0 / canvasEl.clientHeight, w: w0, pitch: 0.1,
        spin: -0.3 + drift + (u + spun) * (calm ? 0 : Math.PI * 2) + turn, still: calm, sway,
      });
      if (more || speed || turning) next();
    }
    ask();
    redraw.current = ask;
    centre.current = () => { turn = 0; speed = 0; };

    async function load() {
      const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      if (!probe) return;
      // Software rendering would freeze the page, so it counts as "no graphics chip".
      const info = probe.getExtension("WEBGL_debug_renderer_info");
      const chip = String(probe.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : probe.RENDERER));
      if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(chip)) return;
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      const { createSchau } = await import("./schau");
      if (closed) return;
      let view: Schau;
      try {
        view = createSchau(canvasEl) as Schau;
      } catch {
        return; // no usable WebGL: keep the picture
      }
      scene.current = view;
      view.setArt(latest.current, calm);
      canvasEl.addEventListener("webglcontextlost", () => { scene.current?.dispose(); scene.current = null; setLive(false); }, { signal });
      setLive(true);
      born = performance.now();
      ask();
      const warm = () => { if (scene.current?.warm()) later(warm, 90); };
      later(warm, 1200);
    }
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { last = performance.now(); ask(); }
    });
    seen.observe(stageEl);
    const start = () => {
      if ("requestIdleCallback" in window) idle = requestIdleCallback(() => void load(), { timeout: 1500 });
      else later(() => void load(), 200);
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true, signal });

    canvasEl.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      held = true; travel = 0; x = event.clientX;
      canvasEl.setPointerCapture(event.pointerId);
      canvasEl.classList.add("greift");
    }, { signal });
    canvasEl.addEventListener("pointermove", (event) => {
      if (!held) return;
      const d = event.clientX - x;
      x = event.clientX; travel += Math.abs(d); speed = d * 0.009;
      if (calm) { turn += speed; speed = 0; }
      ask();
    }, { signal });
    for (const type of ["pointerup", "pointercancel"] as const) canvasEl.addEventListener(type, () => {
      if (held && travel < 6 && type === "pointerup") scene.current?.tipp();
      held = false;
      last = performance.now();
      canvasEl.classList.remove("greift");
      ask();
    }, { signal });
    addEventListener("scroll", ask, { passive: true, signal });
    // Keyboard and screen reader users reach a control: bring its scene onto the stage.
    stageEl.addEventListener("focusin", (event) => {
      if (hero.contains(event.target as Node)) {
        // Browsers scroll only as far as needed, which can leave the form faded out. Show it fully,
        // but only if it was out of view on focus: visitors who scroll on afterwards must not be pulled back.
        const faded = () => {
          const top = stageEl.getBoundingClientRect().top, need = Math.max(0, HEAD + hero.offsetHeight - innerHeight);
          return { top, need, away: -top > need + track().first * 0.12 };
        };
        if (!faded().away) return;
        requestAnimationFrame(() => {
          const { top, need, away } = faded();
          if (!closed && away) scrollTo({ top: scrollY + top + need, behavior: "instant" });
        });
        return;
      }
      const i = scenes.findIndex((el) => el.contains(event.target as Node));
      if (i < 0 || scenes[i].classList.contains("an")) return;
      const { length, first } = track();
      scrollTo({ top: scrollY + stageEl.getBoundingClientRect().top + first + (i + 0.5) * length, behavior: "instant" });
    }, { signal });
    addEventListener("resize", () => {
      place();
      // Mobile browsers resize while their address bar slides away.
      if (innerWidth === width && Math.abs(innerHeight - height) < 120) return;
      width = innerWidth; height = innerHeight;
      scene.current?.size();
      ask();
    }, { signal });

    return () => {
      closed = true;
      abort.abort();
      seen.disconnect();
      timers.forEach(clearTimeout);
      if (idle) cancelIdleCallback(idle);
      cancelAnimationFrame(raf);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    latest.current = trade;
    scene.current?.setArt(trade, matchMedia("(prefers-reduced-motion: reduce)").matches);
    redraw.current();
  }, [trade]);

  function pick(next: TradeId) {
    centre.current();
    setSent(false);
    setTrade(next);
  }

  const look = tradeLook[trade], text = tradeText[lang][trade], who = name.trim() || text.muster;
  const [question, min, max, first, answer] = play[lang][trade];
  const count = counts[trade] ?? first;
  function step(by: number) {
    setCounts({ ...counts, [trade]: Math.min(max, Math.max(min, count + by)) });
    setSent(false);
    scene.current?.tipp();
    redraw.current();
  }
  return (
    <section id="stage" ref={stage} aria-label={t.stage} className={live ? "live" : undefined} suppressHydrationWarning
      style={{ "--bg": look.bg, "--fl": look.fl, "--tx": look.tx, "--kn": look.kn, "--kt": look.kt, "--fs": look.gr / 88 } as CSSProperties}>
      <div className="held">
        <h1>{t.title}</h1>
        <p className="unter">{t.lead}</p>
        <form id="probe" ref={form} onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="name">{t.name}</label>
          <input id="name" type="text" maxLength={34} autoComplete="organization" placeholder={t.placeholder} enterKeyHint="done" value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} />
          <fieldset>
            <legend>{t.trade}</legend>
            <div className="wahl" id="branchen">
              {tradeIds.map((id) => (
                <label key={id}><input type="radio" name="art" value={id} checked={trade === id} onClick={() => pick(id)} onChange={() => pick(id)} /><span>{tradeText[lang][id].name}</span></label>
              ))}
            </div>
          </fieldset>
        </form>
        {draftHref(lang) && <a className="taste entwurf" href={draftHref(lang)}>{t.draft.button}</a>}
        <p className="hinweis">{live ? <><span className="maus">{t.mouse}</span><span className="finger">{t.touch}</span> {t.note}</> : t.flatNote}</p>
      </div>
      <div className="fest">
        <div className="farbe w2" /><div className="farbe w3" />
        <div className="ding" aria-hidden="true">
          <i />
          {/* eslint-disable-next-line @next/next/no-img-element -- swapped at runtime, exported as a static file */}
          <img src={`/images/start/${trade}.webp`} alt="" width={560} height={560} fetchPriority="high" />
        </div>
        <canvas id="schau" ref={canvas} role="img" aria-label={t.canvas} aria-hidden={live ? undefined : true} />
        <div className="szene s1">
          <p className="wer">{who}</p>
          <p className="satz" style={{ fontFamily: `"${look.schrift}", var(--start-title), sans-serif` }}>{text.satz.map((line) => <span key={line}>{line} </span>)}</p>
          <h2>{t.scenes[0][0]}</h2><p>{t.scenes[0][1]}</p>
        </div>
        <div className="szene s2">
          <h2>{t.scenes[1][0]}</h2><p>{t.scenes[1][1]}</p>
          <div className="zaehler" role="group" aria-label={question}>
            <p>{question}</p>
            <button type="button" className="knopf" aria-label={t.less} disabled={count <= min} onClick={() => step(-1)}>−</button>
            <b aria-hidden="true">{count}</b>
            <button type="button" className="knopf" aria-label={t.moreOf} disabled={count >= max} onClick={() => step(1)}>+</button>
            <output aria-live="polite">{answer(count)}</output>
          </div>
        </div>
        <div className="szene s3">
          <h2>{t.scenes[2][0]}</h2><p>{t.scenes[2][1]}</p>
          <button type="button" className="knopf" onClick={() => { setSent(true); scene.current?.tipp(); redraw.current(); }}>{text.taste}</button>
          <div className="post" role="status">{sent && <div><small>{t.inbox} {who}</small><b>{answer(count)}</b><em>{t.inboxHint}</em></div>}</div>
        </div>
      </div>
    </section>
  );
}
