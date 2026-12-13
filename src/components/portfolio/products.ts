import type { Language } from "./routes";

export const kinevato = {
  name: "Kinevato",
  domain: "kinevato.com",
  instagram: "kinevato",
  logo: "kinevato-logo.webp",
  de: "Die Produktvorschau zeigt, wie die Trainings-App aussehen wird, die ich gerade entwickle.",
  en: "Explore a preview of the workout app I’m developing.",
} as const;

export const products = [
  {
    name: "Trainerfinden",
    domain: "trainerfinden.de",
    instagram: "trainerfinden",
    logo: "trainerfinden-logo.svg",
    de: "Finden Sie einen passenden Trainer in Ihrer Nähe oder für Online-Coaching.",
    en: "Find a personal trainer near you or a coach to work with online.",
  },
  kinevato,
  {
    name: "Gymatlas",
    domain: "gymatlas.de",
    instagram: "gymatlas.de",
    logo: "gymatlas.png",
    de: "Ein erster Einblick in die Fitnessstudiosuche, die noch in Entwicklung ist.",
    en: "Get a first look at a gym directory that’s still in development.",
  },
  {
    name: "Athlevato",
    domain: "athlevato.com",
    instagram: "athlevato",
    logo: "athlevato-ink.svg",
    de: "Sport- und Lifestyle-Marken finden hier Models und können Produktvideos anfragen.",
    en: "Sports and lifestyle brands can find models and request product videos.",
  },
];

export function productHref(product: { domain: string }, lang: Language): string {
  return `https://${product.domain}${lang === "en" ? "/en/index.html" : "/"}`;
}
