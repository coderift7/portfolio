import type { Language } from "../routes";

/**
 * `true` shows the price calculator on the homepage. `false` invites visitors to
 * ask for an individual quote, in line with the decision of 5 December 2026 to
 * publish no fixed packages.
 */
export const SHOW_PRICES: boolean = false;

/**
 * Address of the draft request page. Empty means switched off: the homepage
 * then promises a preview only after a personal project check. Set
 * NEXT_PUBLIC_DRAFT_URL at build time once the service behind it is running.
 */
const draftUrl = process.env.NEXT_PUBLIC_DRAFT_URL ?? "";
export const draftHref = (lang: Language) => draftUrl && (lang === "en" ? `${draftUrl}?lang=en` : draftUrl);

export const tradeIds = ["cafe", "baeckerei", "friseur", "schreiner", "werkstatt", "gasthaus"] as const;
export type TradeId = (typeof tradeIds)[number];

/** Look of the example page, shared by the 3D stage and its flat fallback. */
export const tradeLook: Record<TradeId, { bg: string; fl: string; tx: string; kn: string; kt: string; schrift: string; gr: number }> = {
  cafe: { bg: "#f0dcc0", fl: "#e0a878", tx: "#43210f", kn: "#b4512e", kt: "#fff", schrift: "Caprasimo", gr: 88 },
  baeckerei: { bg: "#f7c454", fl: "#fbe3a4", tx: "#4a1c06", kn: "#a3400f", kt: "#fff", schrift: "Alfa Slab One", gr: 74 },
  friseur: { bg: "#efc9c6", fl: "#d98f92", tx: "#2a1526", kn: "#7d2f4f", kt: "#fff", schrift: "Playfair Display", gr: 92 },
  schreiner: { bg: "#1f4a3b", fl: "#2f6a54", tx: "#f6ecd6", kn: "#e9b25c", kt: "#2a1a08", schrift: "Bricolage Grotesque", gr: 86 },
  werkstatt: { bg: "#f3c51d", fl: "#fbe16b", tx: "#17181a", kn: "#d8342a", kt: "#fff", schrift: "Anton", gr: 112 },
  gasthaus: { bg: "#1f3358", fl: "#35528a", tx: "#fbf1da", kn: "#f0a01c", kt: "#231402", schrift: "Grenze Gotisch", gr: 116 },
};

type TradeText = { name: string; satz: [string, string, string]; taste: string; muster: string };

export const tradeText: Record<Language, Record<TradeId, TradeText>> = {
  de: {
    cafe: { name: "Café", satz: ["Erst Kaffee.", "Dann der", "Rest."], taste: "Tisch reservieren", muster: "Ihr Café" },
    baeckerei: { name: "Bäckerei", satz: ["Seit vier", "Uhr wach.", "Für Sie."], taste: "Brot vorbestellen", muster: "Ihre Bäckerei" },
    friseur: { name: "Friseur", satz: ["Sitzt.", "Auch morgen", "früh."], taste: "Termin buchen", muster: "Ihr Salon" },
    schreiner: { name: "Schreinerei", satz: ["Aus dem", "Baum wird", "Ihr Tisch."], taste: "Möbel anfragen", muster: "Ihre Schreinerei" },
    werkstatt: { name: "Werkstatt", satz: ["LÄUFT", "WIEDER", "RUND."], taste: "Termin holen", muster: "Ihre Werkstatt" },
    gasthaus: { name: "Gasthaus", satz: ["Heute kocht", "zu Hause", "keiner."], taste: "Tisch reservieren", muster: "Ihr Gasthaus" },
  },
  en: {
    cafe: { name: "Café", satz: ["Coffee first.", "The rest", "can wait."], taste: "Book a table", muster: "Your Café" },
    baeckerei: { name: "Bakery", satz: ["Up at four", "so you can", "sleep in."], taste: "Order bread", muster: "Your Bakery" },
    friseur: { name: "Hair salon", satz: ["Still looks", "good", "tomorrow."], taste: "Book a cut", muster: "Your Salon" },
    schreiner: { name: "Joinery", satz: ["Once a tree.", "Soon your", "table."], taste: "Ask for a quote", muster: "Your Joinery" },
    werkstatt: { name: "Garage", satz: ["BACK", "ON THE", "ROAD."], taste: "Book a slot", muster: "Your Garage" },
    gasthaus: { name: "Pub", satz: ["Nobody’s", "cooking at", "home tonight."], taste: "Book a table", muster: "Your Pub" },
  },
};

/** The small thing to try in the second scene: question, lowest, highest and first number, answer. */
type Play = [question: string, min: number, max: number, start: number, answer: (n: number) => string];
const metres = (n: number, comma: string) => (Math.ceil(n / 2) * 0.6 + 0.2).toFixed(1).replace(".", comma);
export const play: Record<Language, Record<TradeId, Play>> = {
  de: {
    cafe: ["Wie viele kommen mit?", 1, 12, 4, (n) => (n === 1 ? "Ein Platz am Fenster" : `Tisch für ${n}, heute um 15 Uhr`)],
    baeckerei: ["Wie viele Brezeln?", 1, 40, 6, (n) => `${n} ${n === 1 ? "Brezel" : "Brezeln"}, morgen ab 6 Uhr`],
    friseur: ["Wie viel soll ab?", 1, 30, 3, (n) => `${n} cm kürzer, Freitag um 10 Uhr`],
    schreiner: ["Wie viele sitzen am Tisch?", 2, 14, 6, (n) => `Esstisch für ${n}, etwa ${metres(n, ",")} m lang`],
    werkstatt: ["Wie viele Räder?", 1, 8, 4, (n) => `${n} ${n === 1 ? "Rad" : "Räder"} wechseln, Montag um 8 Uhr`],
    gasthaus: ["Wie viele haben Hunger?", 1, 20, 5, (n) => (n === 1 ? "Ein Platz am Stammtisch" : `Tisch für ${n}, heute um 19 Uhr`)],
  },
  en: {
    cafe: ["How many are coming?", 1, 12, 4, (n) => (n === 1 ? "One seat by the window" : `Table for ${n}, today at 3 pm`)],
    baeckerei: ["How many pretzels?", 1, 40, 6, (n) => `${n} ${n === 1 ? "pretzel" : "pretzels"}, tomorrow from 6 am`],
    friseur: ["How much comes off?", 1, 30, 3, (n) => `${n} cm shorter, Friday at 10 am`],
    schreiner: ["How many at the table?", 2, 14, 6, (n) => `Dining table for ${n}, about ${metres(n, ".")} m long`],
    werkstatt: ["How many wheels?", 1, 8, 4, (n) => `Change ${n} ${n === 1 ? "wheel" : "wheels"}, Monday at 8 am`],
    gasthaus: ["How many are hungry?", 1, 20, 5, (n) => (n === 1 ? "One seat at the bar" : `Table for ${n}, tonight at 7 pm`)],
  },
};

/** One-off prices as published on /preise/, by care plan: none, Basis, Business, Premium. */
export const priceMatrix = [
  [1890, 1790, 1690, 1590],
  [3490, 3290, 3140, 2990],
  [5990, 5690, 5390, 5090],
] as const;
export const carePrices = [0, 99, 199, 399] as const;

export const copy = {
  de: {
    title: "Webseiten zum Anfassen.",
    lead: "Tippen Sie den Namen Ihres Betriebs ein. Dann sehen Sie, wie sich Ihre Seite anfühlen könnte.",
    stage: "Ihre Webseite zum Ausprobieren",
    canvas: "Dreidimensionaler Gegenstand aus der gewählten Branche",
    name: "Ihr Betrieb",
    placeholder: "Name eintippen",
    trade: "Branche",
    mouse: "Ziehen dreht, Klicken bewegt.",
    touch: "Wischen dreht, Tippen bewegt.",
    note: "Alles nur ein Beispiel.",
    flatNote: "Alles nur ein Beispiel.",
    scenes: [
      ["Ein Satz, der hängen bleibt", "Kein „Herzlich willkommen auf unserer Homepage“. Sondern ein Satz, der nur zu Ihrem Betrieb passt."],
      ["Etwas zum Ausprobieren", "Wer etwas in die Hand nimmt, bleibt länger und erinnert sich."],
      ["Ein kurzer Weg zu Ihnen", "Einmal drücken, schon ist die Anfrage da."],
    ],
    less: "Weniger",
    moreOf: "Mehr",
    inbox: "Neue Anfrage für",
    inboxHint: "So käme sie bei Ihnen an.",
    work: "Schon draußen in der Welt.",
    farm: "Schafe, Landleben, Hofgeschichten. Man blättert sich über den Hof, bevor man zum ersten Mal dort steht.",
    farmLink: "Auf’m Schäferhof live ansehen",
    farmAlt: "Startseite von Auf’m Schäferhof mit drei Schafen",
    demos: "Diese beiden sind zum Spielen da.",
    products: "Und das baue ich für mich selbst.",
    productLines: {
      Trainerfinden: "Trainer in der Nähe oder online finden",
      Kinevato: "Trainings-App, in Entwicklung",
      Gymatlas: "Fitnessstudiosuche, in Entwicklung",
      Athlevato: "Fitnessmodels für Marken",
    },
    price: "Was kostet das?",
    priceSite: "Ihre Webseite",
    priceCare: "Betreuung danach",
    packages: [
      ["Sichtbar werden", "Bis zu 6 Seiten, ca. 2 Wochen", ["Kontaktformular", "Bei Google gefunden werden", "Google Unternehmensprofil", "1 Korrekturschleife"]],
      ["Anfragen gewinnen", "Bis zu 8 Seiten, ca. 3 Wochen", ["Alles aus „Sichtbar werden“", "Design nach Ihrem Erscheinungsbild", "Terminbuchung oder Angebotsformular", "2 Korrekturschleifen"]],
      ["Ihr digitaler Mitarbeiter", "Bis zu 12 Seiten, ca. 4 bis 5 Wochen", ["Alles aus „Anfragen gewinnen“", "KI-Chatbot für Kundenanfragen", "Zwei Sprachen", "3 Korrekturschleifen"]],
    ],
    care: [
      ["Ohne", "Sie bekommen die fertige Seite. Hosting und Wartung gibt es auf Wunsch einzeln für 49 € im Monat."],
      ["Basis", "Hosting, Backups, Wartung und 30 Minuten Änderungen im Monat."],
      ["Business", "Alles aus Basis, plus 60 Minuten Änderungen im Monat und ein monatlicher Check Ihrer Sichtbarkeit."],
      ["Premium", "Alles aus Business, plus 120 Minuten Änderungen im Monat und ein kurzer Monatsreport."],
    ],
    once: "einmalig für die Webseite",
    monthly: "im Monat",
    priceNote: "Endpreise, keine Umsatzsteuer nach § 19 UStG. Bei Betreuung gilt eine Mindestlaufzeit von 12 Monaten, danach monatlich kündbar. Hat Ihre Seite einen besonderen Wunsch, kennen Sie den Endpreis, bevor es losgeht.",
    priceButton: "Damit anfragen",
    quote: "Das hängt davon ab, was Ihre Seite können soll. Wir sprechen kurz darüber, dann bekommen Sie ein Angebot mit Endpreis. Sie kennen ihn, bevor es losgeht.",
    fix: "Nur eine kleine Korrektur?",
    fixPrice: "ab 70 €",
    fixNote: "Sie nennen mir die Seite und die gewünschte Änderung. Endpreis, keine Umsatzsteuer nach § 19 UStG.",
    fixButton: "Korrektur anfragen",
    quoteButton: "Angebot anfragen",
    more: "Es muss keine ganze Webseite sein.",
    trainers: "Website für Trainer",
    check: "Kostenloser Website-Check",
    steps: "Erst sehen. Dann entscheiden.",
    stepList: [
      ["Wir reden kurz", "Was machen Sie, wer soll Sie finden, was nervt an der alten Seite? Am Telefon, per Video oder persönlich nach Absprache. Danach sage ich Ihnen, ob ich eine Vorschau für Sie baue."],
      ["Sie probieren Ihre Website aus", "Passt Ihr Projekt, bekommen Sie die komplette Website als private Vorschau. Mit Ihrem Namen und Ihrer Welt, zum Anklicken und Ausprobieren."],
      ["Sie entscheiden", "Gefällt sie Ihnen, geht sie nach dem Kauf online, auf Wunsch mit Hosting und Wartung. Wenn nicht, gehen wir freundlich auseinander."],
    ],
    draft: {
      button: "Kostenlosen Entwurf anfordern",
      stepList: [
        ["Sie fordern Ihren Entwurf an", "Ihr Betrieb, Ihre E-Mail-Adresse und Ihre jetzige Website, falls es eine gibt. Sie bekommen eine Nachricht und starten den Entwurf mit einem Klick."],
        ["Ihre neue Website entsteht", "Ich baue sie mit Unterstützung einer KI. Bevor Sie sie bekommen, wird sie geprüft und von mir freigegeben. Ist ein Platz frei, haben Sie nach 24 Stunden Ihren privaten Link mit Passwort. Den genauen Termin sehen Sie schon beim Anfordern."],
        ["Sie probieren und entscheiden", "14 Tage lang klicken Sie sich in Ruhe durch und sehen den Endpreis. Gefällt sie Ihnen, bestellen Sie online. Soll etwas anders sein, schreiben Sie es dazu. Wenn nicht, gehen wir freundlich auseinander."],
      ],
      faqs: [
        ["Kostet mich die Vorschau etwas?", "Nein. Sie sehen Ihre komplette Website und entscheiden erst danach, ob Sie sie kaufen."],
        ["Was ist, wenn ich noch keine Website habe?", "Kein Problem. Lassen Sie das Feld leer und beschreiben Sie in zwei, drei Sätzen, was Sie machen."],
      ],
      text: "Fordern Sie Ihren Entwurf an und probieren Sie aus, wie Ihre neue Website aussehen kann. Komplett, privat und kostenlos.",
    },
    about: "Hallo, ich bin Michael.",
    aboutAlt: "Michael Höger lächelt am Schreibtisch vor zwei Bildschirmen",
    aboutQuote: "Am liebsten ist mir der Moment, in dem ich jemandem zum ersten Mal zeigen kann, wie seine Idee auf dem eigenen Handy aussieht.",
    aboutText: "1974 in Koblenz geboren, heute mit meiner Frau Lina in Limburg zu Hause. Webdesign und App-Entwicklung betreibe ich im Nebengewerbe. Sie sprechen immer mit mir, nie mit einer Hotline.",
    aboutLink: "Die ganze Geschichte, Kochlöffel-Schlagzeug inklusive",
    faq: "Häufige Fragen",
    faqs: [
      ["Kann ich eine bestehende Website überarbeiten lassen?", "Ja. Schicken Sie mir die Seitenadresse und beschreiben Sie die gewünschte Änderung."],
      ["Kostet mich die Vorschau etwas?", "Nein. Ich prüfe zuerst kurz, ob Ihr Projekt passt. Sage ich Ihnen eine Vorschau zu, sehen Sie Ihre komplette Website und entscheiden erst danach, ob Sie sie kaufen."],
    ],
    contact: "Zeigen Sie mir Ihren Betrieb.",
    contactText: "Erzählen Sie mir kurz, was Sie machen. Ich melde mich persönlich.",
    contactNamed: (name: string) => `Wie könnte die Seite von „${name}“ aussehen? Ich schaue mir Ihr Projekt an und melde mich persönlich. Ihre Angaben von oben stehen schon in der Nachricht.`,
    form: "Anfrage schreiben",
    book: "Kennenlernen buchen",
    checkTitle: "Sie haben schon eine Seite?",
    checkText: "Der kostenlose Website-Check zeigt, wo es hakt: Ladezeit am Handy, Auffindbarkeit bei Google, defekte Links. Die Tipps kommen per E-Mail.",
    checkButton: "Seite prüfen lassen",
    message: {
      hello: "Hallo Herr Höger,",
      wish: "ich möchte sehen, wie meine Webseite aussehen könnte.",
      quoteWish: "ich möchte ein Angebot für eine Webseite.",
      goal: "Das sollen meine Kunden dort erledigen können:",
      business: "Betrieb",
      package: "Paket",
      care: "Betreuung",
      bye: "Viele Grüße",
    },
  },
  en: {
    title: "Hands-on websites.",
    lead: "Type in the name of your business and see what your own website could feel like.",
    stage: "Try out your website",
    canvas: "Three-dimensional object from the chosen trade",
    name: "Your business",
    placeholder: "Type your name",
    trade: "Type of business",
    mouse: "Drag to turn, click to move.",
    touch: "Swipe to turn, tap to move.",
    note: "All just an example.",
    flatNote: "All just an example.",
    scenes: [
      ["A line that sticks", "No “Welcome to our homepage”. Just one line that could only be about your business."],
      ["Something to try", "People who get to play stay longer and remember you."],
      ["A short way to you", "One press and the enquiry is there."],
    ],
    less: "Fewer",
    moreOf: "More",
    inbox: "New enquiry for",
    inboxHint: "This is how it would reach you.",
    work: "Already out in the world.",
    farm: "Sheep, country life and stories from the farm. You can wander around before you’ve ever set foot there.",
    farmLink: "Visit Auf’m Schäferhof",
    farmAlt: "Auf’m Schäferhof homepage with three sheep",
    demos: "These two are here to be played with.",
    products: "And these are my own.",
    productLines: {
      Trainerfinden: "Find a trainer nearby or online",
      Kinevato: "Workout app, in development",
      Gymatlas: "Gym directory, in development",
      Athlevato: "Fitness models for brands",
    },
    price: "What does it cost?",
    priceSite: "Your website",
    priceCare: "Care afterwards",
    packages: [
      ["Get seen", "Up to 6 pages, about 2 weeks", ["Contact form", "Found on Google", "Google Business Profile", "1 round of changes"]],
      ["Get enquiries", "Up to 8 pages, about 3 weeks", ["Everything in “Get seen”", "Design to match your branding", "Online booking or quote form", "2 rounds of changes"]],
      ["Your digital assistant", "Up to 12 pages, about 4 to 5 weeks", ["Everything in “Get enquiries”", "AI chatbot for customer questions", "Two languages", "3 rounds of changes"]],
    ],
    care: [
      ["None", "You get the finished website. Hosting and maintenance are available separately for €49 a month."],
      ["Basic", "Hosting, backups, maintenance and 30 minutes of changes a month."],
      ["Business", "Everything in Basic, plus 60 minutes of changes a month and a monthly visibility check."],
      ["Premium", "Everything in Business, plus 120 minutes of changes a month and a short monthly report."],
    ],
    once: "one-off, for the website",
    monthly: "a month",
    priceNote: "Final prices. No VAT is charged under section 19 of the German VAT Act. Care plans run for at least 12 months and can then be cancelled monthly. If you need something special, you’ll know the final price before we start.",
    priceButton: "Ask about this",
    quote: "That depends on what your website needs to do. We’ll talk it through, then you’ll get a quote with a final price. You’ll know it before we start.",
    fix: "Just a small fix?",
    fixPrice: "from €70",
    fixNote: "Send me the page and tell me what you’d like to change. Final price. No VAT is charged under section 19 of the German VAT Act.",
    fixButton: "Ask for a fix",
    quoteButton: "Ask for a quote",
    more: "It doesn’t have to be a whole website.",
    trainers: "Websites for trainers",
    check: "Free website check",
    steps: "See it first. Then decide.",
    stepList: [
      ["We have a quick chat", "What do you do, who should find you, and what bothers you about your current site? By phone, on a video call or in person by arrangement. Then I’ll tell you whether I can build a preview for you."],
      ["You try out your website", "If your project is a good fit, you’ll get the complete website as a private preview. Your name, your world, ready to click and explore."],
      ["You decide", "If you like it, it goes online once you’ve bought it, with hosting and maintenance if you want. If not, we part as friends."],
    ],
    draft: {
      button: "Request my free draft",
      stepList: [
        ["You request your draft", "Your business, your email address and your current website if you have one. You’ll get a message and start the draft with one click."],
        ["Your new website takes shape", "I build it with the help of AI. Before you get it, it’s checked and I approve it. If a place is free, you’ll have your private link and password after 24 hours. You’ll see the exact time when you make your request."],
        ["You try it and decide", "You have 14 days to click around, and you’ll see the final price. If you like it, order online. If something should change, just tell me. If not, we part as friends."],
      ],
      faqs: [
        ["Do I pay for the preview?", "No. You’ll see your complete website and only then decide whether to buy it."],
        ["What if I don’t have a website yet?", "No problem. Leave the field empty and describe in two or three sentences what you do."],
      ],
      text: "Request your draft and try out what your new website could look like. Complete, private and free.",
    },
    about: "Hi, I’m Michael.",
    aboutAlt: "Michael Höger smiling at his desk in front of two screens",
    aboutQuote: "My favourite moment is showing someone what their idea looks like on their own phone for the very first time.",
    aboutText: "Born in Koblenz in 1974, now at home in Limburg with my wife, Lina. I run my web design and app development business part-time. You’ll always talk to me, never to a hotline.",
    aboutLink: "The whole story, wooden-spoon drum kit included",
    faq: "Frequently asked questions",
    faqs: [
      ["Can I ask you to update an existing site?", "Yes. Send me the page address and describe what you’d like to change."],
      ["Do I pay for the preview?", "No. First I’ll take a quick look at whether your project is a good fit. If I agree to build a preview, you’ll see your complete website and only then decide whether to buy it."],
    ],
    contact: "Show me your business.",
    contactText: "Tell me briefly what you do. I’ll get back to you personally.",
    contactNamed: (name: string) => `What could the website for “${name}” look like? I’ll take a look at your project and get back to you personally. The details you entered above are already in the message.`,
    form: "Write to me",
    book: "Book an introduction",
    checkTitle: "Already have a website?",
    checkText: "The free website check shows what’s holding it back: loading time on phones, visibility on Google and broken links. The report arrives by email, in German.",
    checkButton: "Check my website",
    message: {
      hello: "Hello Michael,",
      wish: "I’d like to see what my website could look like.",
      quoteWish: "I’d like a quote for a website.",
      goal: "What my customers should be able to do there:",
      business: "Business",
      package: "Package",
      care: "Care plan",
      bye: "Best regards",
    },
  },
} as const;

export function euro(value: number, lang: Language): string {
  const digits = String(value).replace(/\B(?=(\d{3})+$)/, lang === "en" ? "," : ".");
  return lang === "en" ? `€${digits}` : `${digits} €`;
}
