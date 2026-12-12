import { ThanksPage } from "@/components/portfolio/CheckPages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("en", "thanks");

export default function Page() {
  return <ThanksPage lang="en" />;
}
