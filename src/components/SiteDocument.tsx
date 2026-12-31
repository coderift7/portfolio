import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { siteConfig } from "@/config/site";
import CookieBanner from "@/components/CookieBanner";
import MetaPixel from "@/components/MetaPixel";
import Analytics from "@/components/Analytics";
import VisitCounter from "@/components/VisitCounter";
import ScrollTrackerLoader from "@/components/ScrollTrackerLoader";
import { siteUrl } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  // "optional": a font that misses the first paint is never swapped in, so a
  // late-arriving font cannot reflow the page (CLS). With "swap", clients without
  // a local Arial (Ubuntu CI runners, Android) get no metric-adjusted fallback
  // from next/font and the swap shifted /preise/ by CLS 0.25 (CI, 2026-09-13).
  display: "optional",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "optional", // same reasoning as Inter above
});


export const siteMetadata: Metadata = {
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [
      {
        url: `${siteUrl}/images/og-image-20261001.png`,
        width: 1200,
        height: 630,
        alt: "Michael Höger – Webseiten, die Ihnen Kunden bringen",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [`${siteUrl}/images/og-image-20261001.png`],
  },
  keywords: [
    "Webdesign",
    "Webentwicklung",
    "SEO",
    "KI-Optimierung",
    "Webseite erstellen lassen",
    "Freelancer Webdesign",
    "kleine Unternehmen",
    "Limburg",
    "ChatGPT Optimierung",
  ],
  manifest: "/manifest.json",
  other: {
    "theme-color": "#0D9488",
  },
  robots: { index: true, follow: true },
};

export default function SiteDocument({
  lang = "de",
  children,
}: Readonly<{
  children: React.ReactNode;
  lang?: "de" | "en";
}>) {
  return (
    <html lang={lang} className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- This component renders the App Router root document. */}
      <head>
        {/* Apply the saved theme before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}})()`,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <CookieBanner lang={lang} />
        <MetaPixel />
        <Analytics />
        <VisitCounter />
        <ScrollTrackerLoader />
      </body>
    </html>
  );
}
