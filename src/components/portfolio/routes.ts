export type Language = "de" | "en";
export type PortfolioRoute = "home" | "fitness" | "check" | "thanks";

const paths: Record<PortfolioRoute, string> = {
  home: "/",
  fitness: "/fuer-fitness/",
  check: "/website-check/",
  thanks: "/website-check/danke/",
};

export function portfolioHref(lang: Language, route: PortfolioRoute): string {
  return (lang === "en" ? "/en" : "") + paths[route];
}
