export type InquiryTopic = "general" | "web" | "fix" | "posts" | "video" | "app" | "automation" | "fitness" | "check";

export const inquiryTopics = {
  general: {
    de: ["Projekt besprechen", "Was soll für Ihre Kunden einfacher werden?", "Zum Beispiel ein Probetraining vereinbaren, einen Rückruf anfragen oder einen passenden Kurs finden."],
    en: ["Discuss your project", "What would you like to make easier for your customers?", "For example, booking a trial session, requesting a call back or finding the right class."],
  },
  web: {
    de: ["Eine neue Website gestalten", "Was sollen Ihre Kunden auf Ihrer Website erledigen können?", "Beschreiben Sie Ihr Angebot und was Ihre Kunden als Nächstes tun sollen."],
    en: ["Design a new website", "What should your customers be able to do on your website?", "Tell me about your services and what you’d like customers to do next."],
  },
  fix: {
    de: ["Eine Kleinigkeit korrigieren", "Was soll ich an Ihrer Website korrigieren?", "Nennen Sie die betroffene Seite und beschreiben Sie die gewünschte Änderung."],
    en: ["Fix a small issue", "What would you like me to fix on your website?", "Share the page address and describe what you’d like to change."],
  },
  posts: {
    de: ["Fertige Social-Media-Beiträge", "Welche Beiträge brauchen Sie?", "Nennen Sie Ihre Kanäle, das Thema und wie viele Beiträge Sie brauchen."],
    en: ["Ready-to-publish social media posts", "What posts do you need?", "Tell me your channels, the topic and how many posts you need."],
  },
  video: {
    de: ["Kurze Videoclips", "Was soll Ihr Video zeigen?", "Nennen Sie Anlass, Kanal, gewünschte Länge und vorhandenes Bildmaterial."],
    en: ["Short video clips", "What should your video show?", "Tell me the occasion, channel, target length and what footage or images you already have."],
  },
  app: {
    de: ["Eine App entwickeln", "Was soll Ihre App können?", "Beschreiben Sie, wer die App nutzen soll und welche Aufgabe sie lösen soll."],
    en: ["Build an app", "What should your app do?", "Tell me who will use it and what they should be able to do."],
  },
  automation: {
    de: ["Einen Ablauf automatisieren", "Welcher Ablauf soll einfacher werden?", "Beschreiben Sie die Schritte, die Sie heute von Hand erledigen."],
    en: ["Automate a task", "Which process would you like to simplify?", "Tell me which steps you currently do by hand."],
  },
  fitness: {
    de: ["Meine Trainer-Website besprechen", "Welches Training bieten Sie an?", "Erzählen Sie mir, für wen Sie trainieren und wie Interessierte einsteigen können."],
    en: ["Discuss my coaching website", "What kind of training do you offer?", "Tell me who you train and how prospective clients can get started."],
  },
  check: {
    de: ["Umsetzung anfragen", "Was möchten Sie nach dem Check verbessern?", "Nennen Sie die Seite und den Punkt aus dem Bericht, den Sie zuerst angehen möchten."],
    en: ["Request a quote", "What would you like to improve after your website check?", "Share your page address and the finding you would like to tackle first."],
  },
} satisfies Record<InquiryTopic, Record<"de" | "en", [string, string, string]>>;

export const services = ["web", "fix", "posts", "video", "app", "automation"] as const;
