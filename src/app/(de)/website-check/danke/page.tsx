import { ThanksPage } from "@/components/portfolio/CheckPages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "thanks");

export default function Page() {
  return <ThanksPage lang="de" />;
}
