import SiteDocument, { siteMetadata } from "@/components/SiteDocument";

export const metadata = siteMetadata;

export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>;
}
