import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal notice – Michael Höger",
  description: "English translation of the legal notice by Michael Höger, Limburg an der Lahn.",
  alternates: { canonical: "/en/impressum/" },
  robots: { index: false, follow: true },
};

export default function EnglishLegalNotice() {
  return (
    <main id="main" className="legal-doc min-h-screen bg-background">
      <div className="legal-container px-5 pt-16 pb-24">
        <a href="/en/" className="legal-back">← Back to home</a>
        <h1>Legal notice</h1>
        <p>English translation for information only. <a lang="de" href="/impressum/">Deutsches Original</a></p>
        <p className="legal-meta">Information pursuant to Section 5 TMG · As of April 2026</p>

        <h2>Service provider</h2>
        <p>
          Michael Höger<br />
          Johann-Boppe-Str. 19<br />
          65549 Limburg an der Lahn
        </p>

        <h2>Contact</h2>
        <p>
          Email: <a href="mailto:michael@hoeger.dev">michael@hoeger.dev</a>
        </p>

        <h2>Responsible for the content under Section 55 (2) RStV</h2>
        <p>
          Michael Höger<br />
          Johann-Boppe-Str. 19<br />
          65549 Limburg an der Lahn
        </p>

        <h2>Liability for content</h2>
        <p>
          The content of these pages was prepared with the greatest care. However, I cannot guarantee that the content is accurate, complete or up to date. As a service provider, I am responsible for my own content on these pages under general law pursuant to Section 7 (1) TMG. Under Sections 8 to 10 TMG, however, as a service provider I am not obliged to monitor third-party information transmitted or stored, or to investigate circumstances indicating unlawful activity.
        </p>

        <h2>Liability for links</h2>
        <p>
          This website contains links to external third-party websites whose content is beyond my control. I therefore cannot provide any guarantee for this third-party content either. The respective provider or operator of the linked pages is always responsible for their content.
        </p>

        <h2>Copyright</h2>
        <p>
          The content and works created by the site operator on these pages are subject to German copyright law. Reproduction, adaptation, distribution and any use beyond the limits of copyright law require the written consent of the respective author or creator.
        </p>
      </div>
    </main>
  );
}
