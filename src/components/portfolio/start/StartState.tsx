"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Language } from "../routes";
import { carePrices, copy, euro, priceMatrix, SHOW_PRICES, tradeText, type TradeId } from "./copy";

/** What the visitor has entered on the page. Kept in memory only, never stored or sent on its own. */
type Start = {
  lang: Language;
  name: string;
  setName: (name: string) => void;
  trade: TradeId;
  /** The demo passes `chosen: false`; only a trade the visitor picked goes into the message. */
  setTrade: (trade: TradeId) => void;
  site: number;
  care: number;
  choose: (site: number, care: number) => void;
  message: string;
  /** Text for the enquiry form, empty until the visitor has entered something. */
  prefill: string;
  quotePrefill: string;
};

const StartContext = createContext<Start | null>(null);

export function useStart(): Start {
  const value = useContext(StartContext);
  if (!value) throw new Error("useStart needs a StartProvider");
  return value;
}

export function StartProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  const [name, setName] = useState("");
  const [trade, setTrade] = useState<{ id: TradeId; chosen: boolean }>({ id: "cafe", chosen: false });
  const [plan, setPlan] = useState({ site: 0, care: 0, chosen: false });

  const value = useMemo<Start>(() => {
    const t = copy[lang];
    const words = t.message;
    const details: string[] = [];
    const picked = trade.chosen ? tradeText[lang][trade.id].name : "";
    if (name.trim()) details.push(`${words.business}: ${name.trim()}${picked && ` (${picked})`}`);
    else if (picked) details.push(`${t.trade}: ${picked}`);
    if (SHOW_PRICES && plan.chosen) {
      const price = euro(priceMatrix[plan.site][plan.care], lang);
      const care = plan.care ? `, ${words.care} ${t.care[plan.care][0]} ${euro(carePrices[plan.care], lang)} ${t.monthly}` : "";
      details.push(`${words.package}: ${t.packages[plan.site][0]}, ${price}${care}`);
    }
    const draft = (wish: string) => details.length ? [words.hello, "", wish, "", ...details, "", words.goal, ""].join("\n") : "";
    return {
      lang, name, setName,
      trade: trade.id,
      setTrade: (id) => setTrade({ id, chosen: true }),
      prefill: draft(words.wish),
      quotePrefill: draft(words.quoteWish),
      site: plan.site,
      care: plan.care,
      choose: (site, care) => setPlan({ site, care, chosen: true }),
      message: [words.hello, "", words.wish, ...(details.length ? ["", ...details] : []), "", words.bye].join("\n"),
    };
  }, [lang, name, trade, plan]);

  return <StartContext.Provider value={value}>{children}</StartContext.Provider>;
}
