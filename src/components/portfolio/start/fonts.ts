import localFont from "next/font/local";

// "optional" as in SiteDocument: a late font must never move the page.
export const titleFont = localFont({ src: "./fonts/spacegrotesk.woff2", weight: "400 700", variable: "--start-title", display: "optional" });
export const bodyFont = localFont({ src: "./fonts/hanken-grotesk.woff2", weight: "400 700", variable: "--start-body", display: "optional" });

/** Turns on the dark header and the new fonts for a page inside PortfolioFrame, see shell.css. */
export const shellClass = `neu ${titleFont.variable} ${bodyFont.variable}`;
